export default function crearBoton(
  scene,
  x,
  y,
  ancho,
  alto,
  color,
  texto,
  callback
) {

  const boton = scene.add.rectangle(
    x,
    y,
    ancho,
    alto,
    color
  ).setInteractive()

  boton.setStrokeStyle(5, 0xffffff)

  const textoBoton = scene.add.text(
    x,
    y,
    texto,
    {
      fontSize: '28px',
      color: '#fff',
      fontStyle: 'bold'
    }
  )

  textoBoton.setOrigin(0.5)

  boton.on('pointerover', () => {
    boton.setScale(1.05)
    textoBoton.setScale(1.05)
  })

  boton.on('pointerout', () => {
    boton.setScale(1)
    textoBoton.setScale(1)
  })

  boton.on('pointerdown', callback)

  return {
    boton,
    textoBoton
  }
}