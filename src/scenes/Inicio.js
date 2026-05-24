import Phaser from 'phaser'
import crearBoton from '../utils/crearBoton'
import crearNube from '../utils/crearNube'

class Inicio extends Phaser.Scene {

  constructor() {
    super('Inicio')
  }

  create() {

    this.add.rectangle(
      400,
      300,
      800,
      600,
      0xbde0fe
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
      0x95d5b2
    )

    this.add.rectangle(
      400,
      520,
      800,
      18,
      0x6c757d
    )

    for (let i = 0; i < 800; i += 70) {

      this.add.rectangle(
        i,
        520,
        30,
        10,
        0x8d6e63
      )
    }

    const panel = this.add.rectangle(
      400,
      290,
      650,
      360,
      0xfffdf7
    )

    panel.setStrokeStyle(5, 0xa8dadc)

    this.add.text(
      120,
      120,
      '🚂 Trencito de la Igualdad',
      {
        fontSize: '40px',
        color: '#1d3557',
        fontStyle: 'bold'
      }
    )

    this.add.text(
      170,
      220,
      'Hoy iniciaremos un viaje\nlleno de juegos, canciones\n y aprendizajes.',
      {
        fontSize: '28px',
        color: '#444',
        align: 'center',
        lineSpacing: 10
      }
    )

    crearBoton(
      this,
      400,
      470,
      220,
      90,
      0x8ac926,
      'EMPEZAR',
      () => {
        this.scene.start('Mapa')
      }
    )
  }
}

export default Inicio