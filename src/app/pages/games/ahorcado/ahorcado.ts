import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidasService } from '../../../services/partida.service';

@Component({
  selector: 'app-ahorcado',
  imports: [CommonModule],
  templateUrl: './ahorcado.html',
  styleUrl: './ahorcado.css'
})
export class Ahorcado implements OnInit {

  partidasS = inject(PartidasService);
  vista: string = 'lobby';
  palabras: string[] = ['angular', 'programacion4', 'computadora', 'teclado', 'monitor', 'mouse', 'desarrollo', 'software', 'hardware'];
  palabra: string = '';
  letrasAdivinadas: string[] = [];
  errores: number = 0;
  maxErrores: number = 6;
  estado: string = 'jugando';
  abecedario: string[] = 'abcdefghijklmnñopqrstuvwxyz'.split('');
  puntaje: number = 0;
  tiempoInicio: number = 0;

  ngOnInit() {
  }
  iniciarJuego() {
    this.reiniciar();
    this.vista = 'juego';
  }
  reiniciar() {
    this.palabra = this.palabras[Math.floor(Math.random() * this.palabras.length)];
    this.letrasAdivinadas = [];
    this.errores = 0;
    this.estado = 'jugando';
    this.puntaje = 0;
    this.tiempoInicio = Date.now();
  }

  elegirLetra(letra: string) {
    if (this.estado !== 'jugando') return;
    if (this.letrasAdivinadas.includes(letra)) return;

    this.letrasAdivinadas.push(letra);

    if (this.palabra.includes(letra)) {
      this.puntaje += 100;
    }

    if (!this.palabra.includes(letra)) {
      this.errores++;
    }

    this.chequearEstado();
  }

  chequearEstado() {
    const gano = this.palabra.split('').every(l => this.letrasAdivinadas.includes(l));
    if (gano) {
      this.estado = 'gano';
      this.guardar();
    } else if (this.errores >= this.maxErrores) {
      this.estado = 'perdio';
      this.guardar();
    }
  }

  async guardar() {
    const duracion = Math.floor((Date.now() - this.tiempoInicio) / 1000);
    await this.partidasS.guardarPartida(
      'ahorcado',
      this.estado,
      this.puntaje,
      duracion,
      {
        palabra: this.palabra,
        letras_seleccionadas: this.letrasAdivinadas.length,
        errores: this.errores
      }
    );
  }

  letraUsada(letra: string): boolean {
    return this.letrasAdivinadas.includes(letra);
  }

  volverALobby() {
    this.vista = 'lobby';
  }
}