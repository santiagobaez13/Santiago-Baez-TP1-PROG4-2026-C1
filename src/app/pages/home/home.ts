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
  { titulo: "Brainrot Shop", descripcion: "", imagen: "./brainrotshop.png", link: '/games/brainrot-tycoon', textoLink: 'Jugar', color: '#3d1a00' },
  { titulo: "Mayor o Menor", descripcion: "", imagen: "/mayorquemenorque.png", link: '/games/mayor-o-menor', textoLink: 'Jugar', color: '#0a2e1a' },
  { titulo: "Preguntados", descripcion: "", imagen: "preguntados.png", link: '/games/preguntados', textoLink: 'Jugar', color: '#1a0a3d' },
  { titulo: "Ahorcado", descripcion: "", imagen: "/Ahorcado.png", link: '/games/ahorcado', textoLink: 'Jugar', color: '#2e1a0a' }
]
}