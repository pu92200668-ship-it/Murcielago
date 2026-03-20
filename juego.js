class Juego extends Phaser.Scene {

constructor(){
    super("Juego");
}

create(){

    // ---------------- PANTALLA ----------------
    this.ancho = this.scale.width;
    this.alto = this.scale.height;

    // ---------------- FONDO (CORREGIDO) ----------------
    this.fondo = this.add.tileSprite(
        this.ancho / 2,
        this.alto / 2,
        this.ancho,
        this.alto,
        "Fondo"
    );

    // 🔥 AJUSTE CLAVE PARA QUE NO SE DIVIDA
    const textura = this.textures.get("Fondo").getSourceImage();

    this.fondo.setTileScale(
        this.ancho / textura.width,
        this.alto / textura.height
    );

    // ---------------- ANIMACIÓN ----------------
    if (!this.anims.exists("volar")) {
        this.anims.create({
            key: "volar",
            frames: this.anims.generateFrameNumbers("bird", { start: 0, end: 2 }),
            frameRate: 3,
            repeat: -1
        });
    }

    // ---------------- PAJARO ----------------
    this.bird = this.physics.add.sprite(100, this.alto/2, "bird")
    .setScale(1);

    this.bird.play("volar");

    this.bird.body.gravity.y = 900;

    // HITBOX CENTRADO
    this.bird.body.setSize(
        this.bird.width * 0.6,
        this.bird.height * 0.6,
        true
    );

    // ---------------- TUBOS ----------------
    this.pipes = this.physics.add.group();

    // ---------------- PUNTOS ----------------
    this.puntos = 0;
    this.textoPuntos = this.add.text(20,20,"0",{
        fontSize:"40px",
        fill:"#ff008c",
        fontStyle: "bold",
        stroke: "#000000",
        strokeThickness: 4
    });

    // ---------------- CONTROLES ----------------
    this.input.on("pointerdown", this.saltar, this);
    this.input.keyboard.on("keydown-SPACE", this.saltar, this);

    // ---------------- GENERADOR ----------------
    this.time.addEvent({
        delay: 2500,
        callback:this.crearTubos,
        callbackScope:this,
        loop:true
    });

    // ---------------- COLISION ----------------
    this.physics.add.collider(
        this.bird,
        this.pipes,
        this.gameOver,
        null,
        this
    );
}

update(){

    this.verificarCaida();
    this.verificarPuntos();

    // FONDO INFINITO
    this.fondo.tilePositionX += 2;

    // ROTACIÓN PRO
    this.bird.rotation = this.bird.body.velocity.y * 0.002;
}

// ---------------- SALTO ----------------
saltar(){
    this.bird.setVelocityY(-350);
}

// ---------------- CAIDA ----------------
verificarCaida(){
    if(this.bird.y > this.alto){
        this.gameOver();
    }
}

// ---------------- PUNTOS ----------------
verificarPuntos(){

    this.pipes.getChildren().forEach(pipe=>{

        if(pipe.getData("tipo") == "arriba"){

            if(pipe.x < this.bird.x && !pipe.getData("pasado")){

                pipe.setData("pasado",true);
                this.puntos++;
                this.textoPuntos.setText(this.puntos);
                 this.sound.play("punto");
            }
        }
    });
}

// ---------------- TUBOS ----------------
crearTubos(){

    let espacio = 200;
    let posicion = Phaser.Math.Between(this.alto * 0.3, this.alto * 0.7);

    // ARRIBA
    let arriba = this.pipes.create(this.ancho, posicion - espacio, "pipe");

    arriba.setOrigin(0,1);
    arriba.body.allowGravity = false;
    arriba.setVelocityX(-200);
    arriba.setImmovable(true);

    arriba.setData("tipo","arriba");
    arriba.setData("pasado",false);

    arriba.body.setSize(arriba.width * 0.7, arriba.height, true);

    // ABAJO
    let abajo = this.pipes.create(this.ancho,posicion,"pipe");

    abajo.setOrigin(0,0);
    abajo.body.allowGravity = false;
    abajo.setVelocityX(-200);
    abajo.setImmovable(true);

    abajo.setData("tipo","abajo");

    abajo.body.setSize(abajo.width * 0.7, abajo.height, true);

    // LIMPIAR
    this.pipes.getChildren().forEach(pipe=>{
        if(pipe.x < -100){
            pipe.destroy();
        }
    });
}

// ---------------- GAME OVER ----------------
gameOver(){

    this.physics.pause();
    this.bird.setTint(0xff0000);
    this.bird.anims.stop();

    this.time.delayedCall(800, () => {
        this.scene.start("GameOver",{puntos:this.puntos});
        
    });
}

}