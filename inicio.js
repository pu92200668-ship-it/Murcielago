class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
    this.load.image("Fondo","Fondo.png");
    this.load.audio("musica", "musica.mp3");
     this.load.audio("punto", "punto.mp3");
     this.load.audio("gameover", "gameover.mp3");
       this.load.spritesheet("bird", "bird1.png", {
        frameWidth: 64,
        frameHeight: 64
    });
    this.load.image("pipe","pipe.png");
}

create(){

// ACTIVIDAD:

// Cambiar estas posiciones fijas para que se adapten al tamaño del celular

// usando this.scale.width y this.scale.height
this.musica = this.sound.add("musica", {
    loop: true,
    volume: 0.5
});

this.musica.play();

this.fondo = this.add.image(
    this.scale.width / 2,
    this.scale.height / 2,
    "Fondo"
);

this.fondo.setDisplaySize(this.scale.width, this.scale.height);

this.add.text(40,280,"🌙Muercielago🌙",{
    fontSize:"30px",
    fill:"#920000",
        fontStyle: "bold",
        stroke: "#000000",
        strokeThickness: 6,
    backgroundColor: "rgba(0, 0, 0, 0.5)"
});
    let boton = this.add.text(
        this.scale.width / 2,
        this.scale.height / 2 + 80,
        "Play",
            {
                fontSize: "32px",
                color: "#bf0000",
                backgroundColor: "#2c82d3a6",
                stroke: "#ffffff",
                fontStyle: "bold",
                strokeThickness: 3,
                padding: { x: 20, y: 10 }
            }
        ).setOrigin(0.5);

        boton.setInteractive();
        boton.on("pointerdown", () => {
            this.scene.start("Juego");
        });
    }
}