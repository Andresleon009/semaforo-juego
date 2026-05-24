export default function crearTarjeta(
    scene,
    x,
    y,
    ancho,
    alto,
    color
  ) {
  
    const tarjeta = scene.add.rectangle(
      x,
      y,
      ancho,
      alto,
      color
    ).setInteractive()
  
    tarjeta.setStrokeStyle(4, 0xffffff)
  
    tarjeta.on('pointerover', () => {
      tarjeta.setScale(1.02)
    })
  
    tarjeta.on('pointerout', () => {
      tarjeta.setScale(1)
    })
  
    return tarjeta
  }