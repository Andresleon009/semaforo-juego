import Phaser from 'phaser'
import situaciones from '../data/estacion3'

let indice = 0

class Estacion3 extends Phaser.Scene {

  constructor() {
    super('Juego')
  }

  preload() {

    this.load.image('abrazo-mama', 'images/abrazo-mama.jpg')
    this.load.image('abrazo-papa', 'images/abrazo-papa.jpg')
    this.load.image('bicicleta', 'images/bicicleta.jpg')
    this.load.image('pelota', 'images/pelota.jpg')
    this.load.image('empujon', 'images/empujon.jpg')
    this.load.image('oreja', 'images/oreja.jpg')
    this.load.image('violencia-mujer', 'images/violencia-mujer.jpg')
  }

  create() {

    indice = 0

    this.add.rectangle(
      400,
      300,
      800,
      600,
      0xbde0fe
    )

    this.add.rectangle(
      400,
      560,
      800,
      120,
      0x95d5b2
    )

    this.add.text(
      170,
      30,
      '🚂 Estación 3: El Semáforo',
      {
        fontSize: '32px',
        color: '#1d3557',
        fontStyle: 'bold'
      }
    )

    const textoSituacion = this.add.text(
      120,
      90,
      '',
      {
        fontSize: '28px',
        color: '#222',
        align: 'center',
        wordWrap: { width: 560 }
      }
    )

    const imagen = this.add.image(
      400,
      250,
      'abrazo-mama'
    )

    imagen.setScale(0.20)

    const feedback = this.add.text(
      120,
      390,
      '',
      {
        fontSize: '20px',
        color: '#444',
        align: 'center',
        wordWrap: { width: 560 }
      }
    )

    const rojo = this.crearBoton(
      220,
      520,
      0xff595e
    )

    const amarillo = this.crearBoton(
      400,
      520,
      0xffca3a
    )

    const verde = this.crearBoton(
      580,
      520,
      0x8ac926
    )

    const cargarSituacion = () => {

      if (indice >= situaciones.length) {

        textoSituacion.setText(
          '¡Terminamos esta estación!'
        )

        feedback.setText(
          'Todas y todos merecemos respeto.\n\nTus emociones son importantes.'
        )

        imagen.setVisible(false)

        rojo.setVisible(false)
        amarillo.setVisible(false)
        verde.setVisible(false)

        const volver = this.add.rectangle(
          400,
          500,
          260,
          80,
          0x8ac926
        ).setInteractive()

        volver.setStrokeStyle(5, 0xffffff)

        this.add.text(
          290,
          485,
          'VOLVER',
          {
            fontSize: '30px',
            color: '#fff',
            fontStyle: 'bold'
          }
        )

        volver.on('pointerdown', () => {
          this.scene.start('Mapa')
        })

        return
      }

      const actual = situaciones[indice]

      textoSituacion.setText(
        actual.texto
      )

      imagen.setTexture(
        actual.imagen
      )

      imagen.setScale(0.20)

      feedback.setText('')
    }

    const responder = () => {

      feedback.setText(
        situaciones[indice].reflexion
      )

      indice++

      this.time.delayedCall(2200, () => {
        cargarSituacion()
      })
    }

    rojo.on('pointerdown', responder)
    amarillo.on('pointerdown', responder)
    verde.on('pointerdown', responder)

    cargarSituacion()
  }

  crearBoton(x, y, color) {

    const boton = this.add.circle(
      x,
      y,
      55,
      color
    ).setInteractive()

    boton.setStrokeStyle(5, 0xffffff)

    boton.on('pointerover', () => {
      boton.setScale(1.05)
    })

    boton.on('pointerout', () => {
      boton.setScale(1)
    })

    return boton
  }
}

export default Estacion3