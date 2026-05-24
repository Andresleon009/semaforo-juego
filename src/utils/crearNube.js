export default function crearNube(scene, x, y) {

    scene.add.circle(
      x,
      y,
      32,
      0xffffff
    )
  
    scene.add.circle(
      x + 35,
      y,
      42,
      0xffffff
    )
  
    scene.add.circle(
      x + 70,
      y,
      30,
      0xffffff
    )
  }