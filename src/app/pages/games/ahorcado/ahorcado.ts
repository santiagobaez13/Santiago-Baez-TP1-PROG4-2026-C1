import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ahorcado',
  imports: [CommonModule],
  templateUrl: './ahorcado.html',
  styleUrl: './ahorcado.css'
})
export class Ahorcado implements OnInit {

  palabras = ['angular', 'programacion', 'computadora', 'javascript', 'teclado'];
  
  palabra = '';
  letrasAdivinadas: string[] = [];
  errores = 0;
  maxErrores = 6;
  estado: 'jugando' | 'gano' | 'perdio' = 'jugando';
  
  abecedario = 'abcdefghijklmnñopqrstuvwxyz'.split('');

  ngOnInit() {
    this.reiniciar();
  }

  reiniciar() {
    this.palabra = this.palabras[Math.floor(Math.random() * this.palabras.length)];
    this.letrasAdivinadas = [];
    this.errores = 0;
    this.estado = 'jugando';
  }

  elegirLetra(letra: string) {
    if (this.estado !== 'jugando') return;
    if (this.letrasAdivinadas.includes(letra)) return;

    this.letrasAdivinadas.push(letra);

    if (!this.palabra.includes(letra)) {
      this.errores++;
    }

    this.chequearEstado();
  }

  chequearEstado() {
    const gano = this.palabra.split('').every(l => this.letrasAdivinadas.includes(l));
    if (gano) {
      this.estado = 'gano';
    } else if (this.errores >= this.maxErrores) {
      this.estado = 'perdio';
    }
  }

  letraUsada(letra: string): boolean {
    return this.letrasAdivinadas.includes(letra);
  }
}