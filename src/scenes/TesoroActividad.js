import Phaser from 'phaser'

import crearBoton from '../utils/crearBoton'
import crearNube from '../utils/crearNube'

import mensajes from '../data/estacion2'

class TesoroActividad extends Phaser.Scene {

  constructor() {
    super('TesoroActividad')
  }

  create() {

    const mensajeAleatorio =
      Phaser.Utils.Array.GetRandom(mensajes)

    this.add.rectangle(
      400,
      300,
      800,
      600,
      0xfff3b0
    )

    this.add.circle(
      700,
      90,
      55,
      0xffd166
    )

    crearNube(this, 120, 100)
    crearNube(this, 570, 150)

    this.add.rectangle(
      400,
      560,
      800,
      120,
      0xffd6a5
    )

    this.add.text(
      150,
      40,
      '✨ El Tesoro Especial',
      {
        fontSize: '38px',
        color: '#9c6644',
        fontStyle: 'bold'
      }
    )

    this.add.text(
      130,
      120,
      '💛 Dentro de este cofre\nhay un tesoro muy importante.',
      {
        fontSize: '30px',
        color: '#6d6875',
        align: 'center',
        lineSpacing: 12
      }
    )

    const cofre = this.add.rectangle(
      400,
      300,
      240,
      170,
      0x9c6644
    ).setInteractive()

    cofre.setStrokeStyle(6, 0xffffff)

    this.add.text(
      345,
      265,
      '🎁',
      {
        fontSize: '90px'
      }
    )

    const mensaje = this.add.text(
      120,
      430,
      '',
      {
        fontSize: '28px',
        color: '#444',
        align: 'center',
        wordWrap: {
          width: 560
        }
      }
    )

    let descubierto = false

    cofre.on('pointerdown', () => {

      if (descubierto) {
        return
      }

      descubierto = true

      cofre.setFillStyle(0xffe066)

      this.add.circle(
        400,
        300,
        70,
        0xffffff
      )

      this.add.text(
        370,
        255,
        '😊',
        {
          fontSize: '60px'
        }
      )

      mensaje.setText(
        '✨ Tú eres un tesoro ✨\n\n' +
        mensajeAleatorio
      )

      crearBoton(
        this,
        400,
        520,
        320,
        70,
        0x8ac926,
        'CONTINUAR',
        () => {

          this.scene.start(
            'Estacion2Reflexion'
          )
        }
      )
    })
  }
}

export default TesoroActividad