import Phaser from 'phaser'
import crearNube from '../utils/crearNube'
import crearTarjeta from '../utils/crearTarjeta'

class Mapa extends Phaser.Scene {

  constructor() {
    super('Mapa')
  }

  create() {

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

    this.add.circle(
      700,
      90,
      55,
      0xffd166
    )

    crearNube(this, 120, 100)
    crearNube(this, 570, 150)

    this.add.text(
      150,
      40,
      '🚂 Estaciones del Trencito',
      {
        fontSize: '38px',
        color: '#1d3557',
        fontStyle: 'bold'
      }
    )

    const estaciones = [

      {
        titulo: 'Estación 1',
        subtitulo: 'Niñas y niños somos igualmente capaces',
        color: 0xffadad,
        y: 150
      },

      {
        titulo: 'Estación 2',
        subtitulo: 'Niñas y niños somos valiosas y valiosos',
        color: 0xffd6a5,
        y: 250
      },

      {
        titulo: 'Estación 3',
        subtitulo: 'Unidas y unidos frente a las violencias',
        color: 0xcaffbf,
        y: 350
      },

      {
        titulo: 'Estación 4',
        subtitulo: 'Celebramos la diversidad',
        color: 0x9bf6ff,
        y: 450
      }
    ]

    estaciones.forEach((estacion, index) => {

      const caja = crearTarjeta(
        this,
        400,
        estacion.y,
        650,
        75,
        estacion.color
      )

      this.add.text(
        120,
        estacion.y - 20,
        estacion.titulo,
        {
          fontSize: '24px',
          color: '#333',
          fontStyle: 'bold'
        }
      )

      this.add.text(
        120,
        estacion.y + 10,
        estacion.subtitulo,
        {
          fontSize: '18px',
          color: '#444'
        }
      )

      if (index === 0) {

        caja.on('pointerdown', () => {
          this.scene.start('Estacion1')
        })
      }

      else if (index === 1) {

        caja.on('pointerdown', () => {
          this.scene.start('Estacion2')
        })
      }

      else if (index === 2) {

        caja.on('pointerdown', () => {
          this.scene.start('Juego')
        })
      }

      else {

        caja.on('pointerdown', () => {
          this.scene.start('Proximamente')
        })
      }
    })
  }
}

export default Mapa