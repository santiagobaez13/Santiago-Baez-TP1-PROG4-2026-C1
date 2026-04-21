import { Component } from '@angular/core';
import { Card } from '../../components/card/card';


@Component({
  selector: 'app-home',
  imports: [Card],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  cards = [
    {
      titulo: " Brainrot Shop",
      descripcion: "Hola soy Brainrot Shop un juego original basado en Steal a Brainrot y Teamfight Tactics",
      imagen: "./brainrotshop.png",
      link: '',
      textoLink:'Jugar'
    },
    {
      titulo: "Mayor o Menor",
      descripcion:"hola soy el juego de mayor o menor, adivina si el numero es mayor o menor al que te muestro",
      imagen: "/mayorquemenorque.png",
      link: '',
      textoLink:'Jugar'
    },
    {
      titulo: "Preguntados",
      descripcion: "hola soy el juego de preguntados, responde preguntas de cultura general y gana puntos",
      imagen: "preguntados.png",
      link: '',
      textoLink:'Jugar'
    },
    {
            titulo: "Ahorcado",
      descripcion: "Hola, soy el juego del ahorcado, adivina la palabra antes de que se acabe el tiempo",
      imagen: "/Ahorcado.png",
      link: '',
      textoLink:'Jugar'

    }
  ]
}

