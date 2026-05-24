import Estacion2Reflexion from './scenes/Estacion2Reflexion.js'
import Estacion2Narrativa from './scenes/Estacion2Narrativa.js'
import Estacion2Cancion from './scenes/Estacion2Cancion.js'
import TesoroActividad from './scenes/TesoroActividad.js'
import Phaser from 'phaser'

import Inicio from './scenes/Inicio.js'
import Mapa from './scenes/Mapa.js'
import Proximamente from './scenes/Proximamente.js'

import Estacion1 from './scenes/Estacion1.js'
import Estacion2 from './scenes/Estacion2.js'
import Estacion3 from './scenes/Estacion3.js'

const config = {

  type: Phaser.AUTO,

  width: 800,

  height: 600,

  scene: [
    Inicio,
    Mapa,
    Proximamente,
    Estacion1,
    Estacion2,
    Estacion2Cancion,
    Estacion2Narrativa,
    Estacion2Reflexion,
    TesoroActividad,
    Estacion3
  ]
}

new Phaser.Game(config)