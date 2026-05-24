import Phaser from 'phaser'
import actividades from '../data/estacion1'

class Estacion1 extends Phaser.Scene {

  constructor() {
    super('Estacion1')
  }

  create() {

    let indiceActividad = 0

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
      90,
      30,
      '🚂 Estación 1: Igualmente capaces',
      {
        fontSize: '32px',
        color: '#1d3557',
        fontStyle: 'bold'
      }
    )

    this.add.text(
      160,
      80,
      'Niñas y niños podemos hacer muchas cosas.',
      {
        fontSize: '24px',
        color: '#444'
      }
    )

    const tareaTexto = this.add.text(
      200,
      180,
      '',
      {
        fontSize: '40px',
        color: '#222',
        align: 'center'
      }
    )

    const feedback = this.add.text(
      140,
      400,
      '',
      {
        fontSize: '24px',
        color: '#444',
        align: 'center',
        wordWrap: { width: 520 }
      }
    )

    const botonNiña = this.crearBoton(
      180,
      300,
      0xffafcc,
      '👧'
    )

    const botonNiño = this.crearBoton(
      400,
      300,
      0xa2d2ff,
      '👦'
    )

    const botonTodos = this.crearBoton(
      620,
      300,
      0xcaffbf,
      '🧒'
    )

    const cargarActividad = () => {

      if (indiceActividad >= actividades.length) {

        tareaTexto.setText(
          '🎉 Terminamos esta estación'
        )

        feedback.setText(
          'Todas y todos somos igualmente capaces.\n\nPodemos ayudarnos y compartir tareas.'
        )

        botonNiña.setVisible(false)
        botonNiño.setVisible(false)
        botonTodos.setVisible(false)

        const volver = this.add.rectangle(
          400,
          520,
          260,
          80,
          0x8ac926
        ).setInteractive()

        volver.setStrokeStyle(5, 0xffffff)

        this.add.text(
          300,
          505,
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

      const actual = actividades[indiceActividad]

      tareaTexto.setText(actual.tarea)

      feedback.setText('')
    }

    const responder = () => {

      feedback.setText(
        actividades[indiceActividad].reflexion
      )

      indiceActividad++

      this.time.delayedCall(2200, () => {
        cargarActividad()
      })
    }

    botonNiña.on('pointerdown', responder)
    botonNiño.on('pointerdown', responder)
    botonTodos.on('pointerdown', responder)

    cargarActividad()
  }

  crearBoton(x, y, color, emoji) {

    const boton = this.add.circle(
      x,
      y,
      70,
      color
    ).setInteractive()

    boton.setStrokeStyle(5, 0xffffff)

    this.add.text(
      x - 25,
      y - 30,
      emoji,
      {
        fontSize: '48px'
      }
    )

    boton.on('pointerover', () => {
      boton.setScale(1.05)
    })

    boton.on('pointerout', () => {
      boton.setScale(1)
    })

    return boton
  }
}

export default Estacion1