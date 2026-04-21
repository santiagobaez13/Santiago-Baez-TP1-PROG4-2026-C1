import { Component, input, InputSignal,output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  value = input(0);

  imagen: InputSignal<string> = input('/preguntados.png');
  titulo: InputSignal<string> = input('titulo');
  descripcion: InputSignal<string> = input('descripcion');
  link: InputSignal<string> = input('link');
  textoLink: InputSignal<string> = input('textoLink');

  //boton con output
}