import Phaser from 'phaser'

import crearBoton from '../utils/crearBoton'
import crearNube from '../utils/crearNube'

class Estacion2Narrativa extends Phaser.Scene {

  constructor() {
    super('Estacion2Narrativa')
  }

  create() {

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
      120,
      40,
      '✨ El cuento del tesoro',
      {
        fontSize: '38px',
        color: '#9c6644',
        fontStyle: 'bold'
      }
    )

    const panel = this.add.rectangle(
      400,
      300,
      620,
      300,
      0xfffdf7
    )

    panel.setStrokeStyle(5, 0xffffff)

    this.add.text(
      130,
      170,
      '💛 Hace mucho tiempo,\nse escondió un tesoro\nmuy especial.\n\n✨ Muchas personas lo buscaron,\npero pocas descubrieron\nsu verdadero valor.',
      {
        fontSize: '30px',
        color: '#444',
        align: 'center',
        lineSpacing: 16
      }
    )

    this.add.text(
      190,
      420,
      '🌈 Hoy iremos juntas y juntos\n a descubrir ese tesoro.',
      {
        fontSize: '28px',
        color: '#9c6644',
        align: 'center',
        lineSpacing: 12,
        fontStyle: 'bold'
      }
    )

    crearBoton(
      this,
      400,
      510,
      300,
      80,
      0x8ac926,
      'BUSCAR TESORO',
      () => {

        this.scene.start(
          'TesoroActividad'
        )
      }
    )
  }
}

export default Estacion2Narrativa