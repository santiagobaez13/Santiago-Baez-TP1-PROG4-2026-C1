import { Component, input, InputSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  imagen: InputSignal<string> = input('/preguntados.png');
  titulo: InputSignal<string> = input('titulo');
  descripcion: InputSignal<string> = input('descripcion');
  link: InputSignal<string> = input('link');
  textoLink: InputSignal<string> = input('textoLink');
  color: InputSignal<string> = input('#1a1a2e');
}