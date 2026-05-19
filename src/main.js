import Phaser from 'phaser'

const situaciones = [
  {
    texto: 'Una niña abraza a su madre',
    imagen: 'abrazo-mama',
    feedback: 'El cariño puede hacernos sentir seguros.'
  },
  {
    texto: 'Una bicicleta',
    imagen: 'bicicleta',
    feedback: 'Hay cosas que pueden hacernos sentir felices.'
  },
  {
    texto: 'Una pelota',
    imagen: 'pelota',
    feedback: 'Jugar puede ser divertido y seguro.'
  },
  {
    texto: 'Niños abrazando a su padre',
    imagen: 'abrazo-papa',
    feedback: 'El afecto y respeto son importantes.'
  },
  {
    texto: 'Helados',
    imagen: 'helado',
    feedback: 'Algunas cosas nos hacen sentir bien.'
  },
  {
    texto: 'Un hombre golpeando a una mujer',
    imagen: 'violencia-mujer',
    feedback: 'La violencia puede hacer daño.'
  },
  {
    texto: 'Un niño empuja a otro niño',
    imagen: 'empujon',
    feedback: 'Nadie debería hacer daño a otros.'
  },
  {
    texto: 'Una niña es jalada de la oreja',
    imagen: 'oreja',
    feedback: 'Si algo duele o incomoda, puedes pedir ayuda.'
  }
]

let indice = 0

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
      0xdff6ff
    )

    this.add.text(
      120,
      120,
      'El Semáforo de los\nSentimientos',
      {
        fontSize: '48px',
        color: '#1b4965',
        align: 'center',
        fontStyle: 'bold'
      }
    )

    this.add.text(
      170,
      260,
      'Aprendamos a reconocer\nsituaciones seguras y peligrosas',
      {
        fontSize: '28px',
        color: '#444',
        align: 'center'
      }
    )

    const boton = this.add.rectangle(
      400,
      430,
      260,
      90,
      0x8ac926
    ).setInteractive()

    this.add.text(
      320,
      405,
      'COMENZAR',
      {
        fontSize: '32px',
        color: '#fff',
        fontStyle: 'bold'
      }
    )

    boton.on('pointerdown', () => {
      this.scene.start('Juego')
    })
  }
}

class Juego extends Phaser.Scene {

  constructor() {
    super('Juego')
  }

  preload() {

    this.load.image('abrazo-mama', 'images/abrazo-mama.jpg')
    this.load.image('bicicleta', 'images/bicicleta.jpg')
    this.load.image('pelota', 'images/pelota.jpg')
    this.load.image('abrazo-papa', 'images/abrazo-papa.jpg')
    this.load.image('helado', 'images/helado.jpg')
    this.load.image('violencia-mujer', 'images/violencia-mujer.jpg')
    this.load.image('empujon', 'images/empujon.jpg')
    this.load.image('oreja', 'images/oreja.jpg')
  }

  create() {

    this.add.rectangle(
      400,
      300,
      800,
      600,
      0xdff6ff
    )

    this.add.text(
      120,
      20,
      'El Semáforo de los Sentimientos',
      {
        fontSize: '30px',
        color: '#1b4965',
        fontStyle: 'bold'
      }
    )

    const contador = this.add.text(
      700,
      25,
      '',
      {
        fontSize: '22px',
        color: '#444'
      }
    )

    this.add.rectangle(
      400,
      270,
      700,
      390,
      0xffffff
    ).setStrokeStyle(3, 0xb5d6e6)

    const textoSituacion = this.add.text(
      140,
      90,
      '',
      {
        fontSize: '26px',
        color: '#222',
        align: 'center',
        wordWrap: { width: 520 }
      }
    )

    const imagen = this.add.image(
      400,
      240,
      'abrazo-mama'
    )

    imagen.setScale(0.18)

    const feedback = this.add.text(
      140,
      390,
      '',
      {
        fontSize: '22px',
        color: '#333',
        align: 'center',
        wordWrap: { width: 520 }
      }
    )

    const cargarSituacion = () => {

      if (indice >= situaciones.length) {

        textoSituacion.setText(
          '¡Gracias por participar!'
        )

        feedback.setText(
          'Tus emociones son importantes 💛'
        )

        imagen.setVisible(false)

        contador.setText('Final')

        return
      }

      const actual = situaciones[indice]

      textoSituacion.setText(
        actual.texto
      )

      imagen.setTexture(
        actual.imagen
      )

      imagen.setScale(0.18)

      feedback.setText('')

      contador.setText(
        `${indice + 1}/${situaciones.length}`
      )
    }

    const rojo = this.add.circle(
      230,
      500,
      55,
      0xff595e
    ).setInteractive()

    const amarillo = this.add.circle(
      400,
      500,
      55,
      0xffca3a
    ).setInteractive()

    const verde = this.add.circle(
      570,
      500,
      55,
      0x8ac926
    ).setInteractive()

    this.add.text(
      205,
      485,
      'NO',
      {
        fontSize: '24px',
        color: '#fff',
        fontStyle: 'bold'
      }
    )

    this.add.text(
      360,
      485,
      'DUDO',
      {
        fontSize: '18px',
        color: '#000',
        fontStyle: 'bold'
      }
    )

    this.add.text(
      548,
      485,
      'SÍ',
      {
        fontSize: '24px',
        color: '#fff',
        fontStyle: 'bold'
      }
    )

    const responder = () => {

      feedback.setText(
        situaciones[indice].feedback
      )

      indice++

      this.time.delayedCall(1800, () => {
        cargarSituacion()
      })
    }

    rojo.on('pointerdown', responder)
    amarillo.on('pointerdown', responder)
    verde.on('pointerdown', responder)

    cargarSituacion()
  }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scene: [Inicio, Juego]
}

new Phaser.Game(config)