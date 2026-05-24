import Phaser from 'phaser'

import crearBoton from '../utils/crearBoton'
import crearNube from '../utils/crearNube'

class Estacion2Reflexion extends Phaser.Scene {

  constructor() {
    super('Estacion2Reflexion')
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
      '💬 Conversamos juntas y juntos',
      {
        fontSize: '34px',
        color: '#9c6644',
        fontStyle: 'bold'
      }
    )

    const panel = this.add.rectangle(
      400,
      290,
      640,
      320,
      0xfffdf7
    )

    panel.setStrokeStyle(5, 0xffffff)

    this.add.text(
      130,
      150,
      '💛 ¿Quién era el tesoro?\n\n✨ ¿Por qué todas las personas\nsomos importantes?\n\n🌈 ¿Qué cosas bonitas hay en ti?',
      {
        fontSize: '30px',
        color: '#444',
        lineSpacing: 18
      }
    )

    this.add.text(
      120,
      390,
      '🧡 Todas y todos somos\nvaliosas y valiosos.\nMerecemos cariño, respeto\ny buen trato.',
      {
        fontSize: '28px',
        color: '#9c6644',
        align: 'center',
        lineSpacing: 14,
        fontStyle: 'bold'
      }
    )

    crearBoton(
      this,
      400,
      510,
      280,
      75,
      0x8ac926,
      'VOLVER AL MAPA',
      () => {

        this.scene.start('Mapa')
      }
    )
  }
}

export default Estacion2Reflexion