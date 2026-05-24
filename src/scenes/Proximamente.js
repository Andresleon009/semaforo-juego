import Phaser from 'phaser'
import crearBoton from '../utils/crearBoton'

class Proximamente extends Phaser.Scene {

  constructor() {
    super('Proximamente')
  }

  create() {

    this.add.rectangle(
      400,
      300,
      800,
      600,
      0xbde0fe
    )

    this.add.text(
      160,
      180,
      '🚧 Esta estación estará\nlista próximamente',
      {
        fontSize: '40px',
        color: '#1d3557',
        align: 'center',
        fontStyle: 'bold'
      }
    )

    crearBoton(
      this,
      400,
      450,
      260,
      80,
      0x8ac926,
      'VOLVER',
      () => {
        this.scene.start('Mapa')
      }
    )
  }
}

export default Proximamente