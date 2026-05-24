import Phaser from 'phaser'

import crearBoton from '../utils/crearBoton'
import crearNube from '../utils/crearNube'

class Estacion2Cancion extends Phaser.Scene {

  constructor() {
    super('Estacion2Cancion')
  }

  preload() {

    this.load.audio(
      'soyGrande',
      'audio/soy-grande.mp3'
    )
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
      '🎵 Canción del Tesoro',
      {
        fontSize: '38px',
        color: '#9c6644',
        fontStyle: 'bold'
      }
    )

    this.add.text(
      150,
      130,
      '💛 Soy grande,\nsoy fuerte,\nsoy muy inteligente.',
      {
        fontSize: '34px',
        color: '#6d6875',
        align: 'center',
        lineSpacing: 15,
        fontStyle: 'bold'
      }
    )

    this.add.text(
      170,
      280,
      '✨ Yo quiero,\nyo puedo\ny yo me lo merezco.',
      {
        fontSize: '30px',
        color: '#444',
        align: 'center',
        lineSpacing: 15
      }
    )

    const musica = this.sound.add('soyGrande')

    const botonCancion = crearBoton(
      this,
      400,
      430,
      300,
      80,
      0xf4a261,
      'ESCUCHAR CANCIÓN',
      () => {

        if (musica.isPlaying) {

          musica.stop()

          botonTexto.setText(
            'ESCUCHAR CANCIÓN'
          )
        }

        else {

          musica.play()

          botonTexto.setText(
            'PAUSAR CANCIÓN'
          )
        }
      }
    )

    const botonTexto =
      botonCancion.textoBoton

    crearBoton(
      this,
      400,
      520,
      260,
      70,
      0x8ac926,
      'CONTINUAR',
      () => {

        musica.stop()

        this.scene.start(
          'Estacion2Narrativa'
        )
      }
    )
  }
}

export default Estacion2Cancion