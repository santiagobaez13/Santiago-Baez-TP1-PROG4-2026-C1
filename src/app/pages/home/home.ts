import { Component, inject } from '@angular/core';
import { Card } from '../../components/card/card';
import { AuthService } from '../../auth/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Card, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  authService = inject(AuthService);

  cards = [
    {
      titulo: "Brainrot Shop",
      descripcion: "Hola soy Brainrot Shop un juego original basado en Steal a Brainrot y Teamfight Tactics",
      imagen: "./brainrotshop.png",
      link: '/games/brainrot-tycoon',
      textoLink: 'Jugar'
    },
    {
      titulo: "Mayor o Menor",
      descripcion: "hola soy el juego de mayor o menor, adivina si el numero es mayor o menor al que te muestro",
      imagen: "/mayorquemenorque.png",
      link: '/games/mayor-o-menor',
      textoLink: 'Jugar'
    },
    {
      titulo: "Preguntados",
      descripcion: "hola soy el juego de preguntados, responde preguntas de cultura general y gana puntos",
      imagen: "preguntados.png",
      link: '/games/preguntados',
      textoLink: 'Jugar'
    },
    {
      titulo: "Ahorcado",
      descripcion: "Hola, soy el juego del ahorcado, adivina la palabra antes de que se acabe el tiempo",
      imagen: "/Ahorcado.png",
      link: '/games/ahorcado',
      textoLink: 'Jugar'
    }
  ]
}