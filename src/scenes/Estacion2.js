import Phaser from 'phaser'

import crearBoton from '../utils/crearBoton'
import crearNube from '../utils/crearNube'

class Estacion2 extends Phaser.Scene {

  constructor() {
    super('Estacion2')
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
      110,
      40,
      '🧡 Estación 2: El Tesoro',
      {
        fontSize: '38px',
        color: '#9c6644',
        fontStyle: 'bold'
      }
    )

    this.add.text(
      150,
      140,
      '💛 Hoy iremos en busca\n de un tesoro muy especial.',
      {
        fontSize: '32px',
        color: '#6d6875',
        align: 'center',
        lineSpacing: 14,
        fontStyle: 'bold'
      }
    )

    this.add.text(
      120,
      270,
      '✨ En este viaje aprenderemos\nque todas y todos somos\nimportantes y valiosos.',
      {
        fontSize: '28px',
        color: '#444',
        align: 'center',
        lineSpacing: 14
      }
    )

    this.add.text(
      160,
      390,
      '🎵 Primero escucharemos\nuna canción especial.',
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
      500,
      260,
      80,
      0x8ac926,
      'CONTINUAR',
      () => {

        this.scene.start(
          'Estacion2Cancion'
        )
      }
    )

    crearBoton(
      this,
      120,
      60,
      120,
      50,
      0xf28482,
      'VOLVER',
      () => {

        this.scene.start('Mapa')
      }
    )
  }
}

export default Estacion2