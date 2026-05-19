import Phaser from 'phaser'

const situaciones = [
  {
    texto: 'Una mamá abraza a su niña',
    imagen: 'abrazo-mama',
    reflexion:
      'Algunas acciones pueden hacernos sentir cariño, seguridad y confianza.'
  },

  {
    texto: 'Un papá juega con su hijo',
    imagen: 'abrazo-papa',
    reflexion:
      'Jugar y compartir con respeto puede hacernos sentir felices.'
  },

  {
    texto: 'Una bicicleta',
    imagen: 'bicicleta',
    reflexion:
      'Hay cosas que pueden darnos alegría y hacernos sentir bien.'
  },

  {
    texto: 'Una pelota',
    imagen: 'pelota',
    reflexion:
      'Jugar puede ser divertido y ayudarnos a compartir con otras niñas y niños.'
  },

  {
    texto: 'Un niño empuja a otro niño',
    imagen: 'empujon',
    reflexion:
      'Algunas acciones pueden hacernos sentir incómodos, tristes o asustados.'
  },

  {
    texto: 'Una niña es jalada de la oreja',
    imagen: 'oreja',
    reflexion:
      'Si algo duele o incomoda, puedes hablar con una persona adulta de confianza.'
  },

  {
    texto: 'Un hombre intenta golpear a una mujer',
    imagen: 'violencia-mujer',
    reflexion:
      'Todas y todos merecemos respeto y vivir sin violencia.'
  }
]

let indice = 0

class Inicio extends Phaser.Scene {

  constructor() {
    super('Inicio')
  }

  create() {

    indice = 0

    // Cielo
    this.add.rectangle(400, 220, 800, 450, 0xbde0fe)

    // Suelo
    this.add.rectangle(400, 560, 800, 120, 0x95d5b2)

    // Sol
    this.add.circle(700, 90, 55, 0xffd166)

    // Nubes
    this.crearNube(130, 100)
    this.crearNube(600, 150)

    // Vías
    this.add.rectangle(400, 520, 800, 18, 0x6c757d)

    for (let i = 0; i < 800; i += 70) {
      this.add.rectangle(i, 520, 30, 10, 0x8d6e63)
    }

    // Sombra
    const sombra = this.add.rectangle(
      410,
      310,
      650,
      360,
      0x000000,
      0.08
    )

    sombra.setDepth(-1)

    // Caja principal
    const panel = this.add.rectangle(
      400,
      300,
      650,
      360,
      0xfffdf7
    )

    panel.setStrokeStyle(5, 0xa8dadc)

    // Título
    this.add.text(
      115,
      120,
      '🚂 Trencito de la Igualdad',
      {
        fontSize: '42px',
        color: '#1d3557',
        fontStyle: 'bold'
      }
    )

    // Subtítulo
    this.add.text(
      250,
      185,
      'Estación 3: El Semáforo',
      {
        fontSize: '26px',
        color: '#457b9d',
        fontStyle: 'bold'
      }
    )

    // Texto inicio
    this.add.text(
      165,
      250,
      'Chucu chucu...\n\nHoy viajaremos juntas y juntos\npara reconocer situaciones\nque pueden hacernos sentir\nfelices, confundidos o incómodos.',
      {
        fontSize: '23px',
        color: '#444',
        align: 'center',
        lineSpacing: 12
      }
    )

    // Botón
    const boton = this.add.circle(
      400,
      500,
      82,
      0x8ac926
    ).setInteractive()

    boton.setStrokeStyle(6, 0xffffff)

    // Brillo
    this.add.circle(
      375,
      470,
      18,
      0xffffff,
      0.35
    )

    this.add.text(
      338,
      485,
      'INICIAR',
      {
        fontSize: '30px',
        color: '#fff',
        fontStyle: 'bold'
      }
    )

    boton.on('pointerover', () => {
      boton.setScale(1.05)
    })

    boton.on('pointerout', () => {
      boton.setScale(1)
    })

    boton.on('pointerdown', () => {
      this.scene.start('Juego')
    })
  }

  crearNube(x, y) {

    this.add.circle(x, y, 32, 0xffffff)
    this.add.circle(x + 35, y, 42, 0xffffff)
    this.add.circle(x + 70, y, 30, 0xffffff)
  }
}

class Juego extends Phaser.Scene {

  constructor() {
    super('Juego')
  }

  preload() {

    this.load.image('abrazo-mama', 'images/abrazo-mama.jpg')
    this.load.image('abrazo-papa', 'images/abrazo-papa.jpg')
    this.load.image('bicicleta', 'images/bicicleta.jpg')
    this.load.image('pelota', 'images/pelota.jpg')
    this.load.image('empujon', 'images/empujon.jpg')
    this.load.image('oreja', 'images/oreja.jpg')
    this.load.image('violencia-mujer', 'images/violencia-mujer.jpg')
  }

  create() {

    // Fondo
    this.add.rectangle(400, 220, 800, 450, 0xbde0fe)

    // Césped
    this.add.rectangle(400, 560, 800, 120, 0x95d5b2)

    // Sol
    this.add.circle(700, 90, 55, 0xffd166)

    // Nubes
    this.crearNube(120, 90)
    this.crearNube(570, 150)

    // Vías
    this.add.rectangle(400, 520, 800, 18, 0x6c757d)

    for (let i = 0; i < 800; i += 70) {
      this.add.rectangle(i, 520, 30, 10, 0x8d6e63)
    }

    // Sombra
    const sombra = this.add.rectangle(
      410,
      310,
      700,
      400,
      0x000000,
      0.08
    )

    sombra.setDepth(-1)

    // Caja principal
    const panel = this.add.rectangle(
      400,
      300,
      700,
      400,
      0xfffdf7
    )

    panel.setStrokeStyle(5, 0xa8dadc)

    // Encabezado
    this.add.text(
      50,
      30,
      '🚂 Trencito de la Igualdad',
      {
        fontSize: '28px',
        color: '#1d3557',
        fontStyle: 'bold'
      }
    )

    this.add.text(
      420,
      65,
      'Estación 3: El Semáforo',
      {
        fontSize: '18px',
        color: '#457b9d',
        fontStyle: 'bold'
      }
    )

    // Contador
    const contador = this.add.text(
      680,
      25,
      '',
      {
        fontSize: '20px',
        color: '#555'
      }
    )

    // Situación
    const textoSituacion = this.add.text(
      110,
      95,
      '',
      {
        fontSize: '28px',
        color: '#222',
        align: 'center',
        wordWrap: { width: 580 }
      }
    )

    // Marco
    const marco = this.add.rectangle(
      400,
      255,
      290,
      200,
      0xffffff
    )

    marco.setStrokeStyle(4, 0xd9d9d9)

    // Imagen
    const imagen = this.add.image(
      400,
      255,
      'abrazo-mama'
    )

    // ESCALA MÁS PEQUEÑA
    imagen.setScale(0.20)

    // Feedback
    const feedback = this.add.text(
      120,
      395,
      '',
      {
        fontSize: '20px',
        color: '#444',
        align: 'center',
        wordWrap: { width: 580 },
        lineSpacing: 8
      }
    )

    // Botones
    const rojo = this.crearBoton(
      220,
      520,
      0xff595e
    )

    const amarillo = this.crearBoton(
      400,
      520,
      0xffca3a
    )

    const verde = this.crearBoton(
      580,
      520,
      0x8ac926
    )

    // Textos botones
    const textoRojo = this.add.text(
      168,
      505,
      'NO ME\nGUSTA',
      {
        fontSize: '18px',
        color: '#fff',
        align: 'center',
        fontStyle: 'bold'
      }
    )

    const textoAmarillo = this.add.text(
      360,
      505,
      'A\nVECES',
      {
        fontSize: '18px',
        color: '#333',
        align: 'center',
        fontStyle: 'bold'
      }
    )

    const textoVerde = this.add.text(
      535,
      505,
      'SÍ ME\nGUSTA',
      {
        fontSize: '18px',
        color: '#fff',
        align: 'center',
        fontStyle: 'bold'
      }
    )

    const cargarSituacion = () => {

      if (indice >= situaciones.length) {

        textoSituacion.setText(
          '¡Terminamos esta parada del viaje!'
        )

        textoSituacion.setPosition(170, 140)

        feedback.setText(
          'Todas y todos merecemos respeto.\n\nTus emociones son importantes.\n\nSi algo te hace sentir mal,\npuedes hablar con una persona adulta de confianza.'
        )

        feedback.setPosition(120, 240)

        imagen.setVisible(false)
        marco.setVisible(false)

        rojo.setVisible(false)
        amarillo.setVisible(false)
        verde.setVisible(false)

        textoRojo.setVisible(false)
        textoAmarillo.setVisible(false)
        textoVerde.setVisible(false)

        contador.setText('Final')

        return
      }

      const actual = situaciones[indice]

      textoSituacion.setPosition(110, 95)
      feedback.setPosition(120, 395)

      textoSituacion.setText(
        actual.texto
      )

      imagen.setTexture(
        actual.imagen
      )

      // Mantener proporción
      imagen.setScale(0.20)

      imagen.setVisible(true)
      marco.setVisible(true)

      feedback.setText('')

      contador.setText(
        `${indice + 1}/${situaciones.length}`
      )
    }

    const responder = () => {

      feedback.setText(
        situaciones[indice].reflexion
      )

      indice++

      this.time.delayedCall(2600, () => {
        cargarSituacion()
      })
    }

    rojo.on('pointerdown', responder)
    amarillo.on('pointerdown', responder)
    verde.on('pointerdown', responder)

    cargarSituacion()
  }

  crearNube(x, y) {

    this.add.circle(x, y, 32, 0xffffff)
    this.add.circle(x + 35, y, 42, 0xffffff)
    this.add.circle(x + 70, y, 30, 0xffffff)
  }

  crearBoton(x, y, color) {

    const boton = this.add.circle(
      x,
      y,
      60,
      color
    ).setInteractive()

    boton.setStrokeStyle(6, 0xffffff)

    // brillo
    this.add.circle(
      x - 18,
      y - 20,
      15,
      0xffffff,
      0.35
    )

    boton.on('pointerover', () => {
      boton.setScale(1.08)
    })

    boton.on('pointerout', () => {
      boton.setScale(1)
    })

    return boton
  }
}

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scene: [Inicio, Juego]
}

new Phaser.Game(config)