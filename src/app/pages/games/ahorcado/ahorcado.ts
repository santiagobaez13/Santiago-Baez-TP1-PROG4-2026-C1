import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidasService } from '../../../services/partida.service';

@Component({
  selector: 'app-ahorcado',
  imports: [CommonModule],
  templateUrl: './ahorcado.html',
  styleUrl: './ahorcado.css'
})
export class Ahorcado {

  partidasS = inject(PartidasService);

 private readonly palabras = [
  'angular', 'typescript', 'javascript', 'programacion', 'computadora',
  'teclado', 'monitor', 'mouse', 'desarrollo', 'software', 'hardware',
  'algoritmo', 'variable', 'funcion', 'componente', 'servicio', 'interfaz',
  'compilador', 'depurador', 'repositorio', 'framework', 'biblioteca',
  'servidor', 'cliente', 'navegador', 'internet', 'protocolo', 'base',
  'datos', 'consulta', 'memoria', 'procesador', 'pantalla', 'archivo',
  'carpeta', 'sistema', 'operativo', 'red', 'conexion', 'seguridad', 'agustin', 'natalia', 'ramiro' 

];

  vista = signal<string>('lobby');
  palabra = signal<string>('');
  letrasAdivinadas = signal<string[]>([]);
  errores = signal<number>(0);
  estado = signal<string>('jugando');
  puntaje = signal<number>(0);
  private tiempoInicio = 0;

readonly maxErrores = 6;
readonly abecedario = 'abcdefghijklmnñopqrstuvwxyz'.split('');

  // Computed — letras visibles de la palabra
  palabraMostrada = computed(() =>
    this.palabra().split('').map(l => this.letrasAdivinadas().includes(l) ? l : '_')
  );

  // Computed — porcentaje de errores para el dibujo
  porcentajeErrores = computed(() =>
    Math.round((this.errores() / this.maxErrores) * 100)
  );

  iniciarJuego() {
    this.palabra.set(this.palabras[Math.floor(Math.random() * this.palabras.length)]);
    this.letrasAdivinadas.set([]);
    this.errores.set(0);
    this.estado.set('jugando');
    this.puntaje.set(0);
    this.tiempoInicio = Date.now();
    this.vista.set('juego');
  }

elegirLetra(letra: string) {
  if (this.estado() !== 'jugando') return;
  if (this.letrasAdivinadas().includes(letra)) return;

  this.letrasAdivinadas.update(l => [...l, letra]);

  if (!this.palabra().includes(letra)) {
    this.errores.update(e => e + 1);
  }

  this.chequearEstado();
}

      chequearEstado() {
        const gano = this.palabra().split('').every(l => this.letrasAdivinadas().includes(l));
        if (gano) {
          const tiempoSegundos = Math.floor((Date.now() - this.tiempoInicio) / 1000); /// Implemento un bonus de tiempo:para que no sea tan desigual mi tabla de puntajes
          const bonusTiempo = Math.max(0, 500 - tiempoSegundos * 10);
          this.puntaje.set(500 + bonusTiempo);
          this.estado.set('gano');
          this.guardar();
        } else if (this.errores() >= this.maxErrores) {
          this.puntaje.set(0);
          this.estado.set('perdio');
          this.guardar();
        }
      }

  async guardar() {
    const duracion = Math.floor((Date.now() - this.tiempoInicio) / 1000);
    await this.partidasS.guardarPartida(
      'ahorcado',
      this.estado(),
      this.puntaje(),
      duracion,
      {
        palabra: this.palabra(),
        letras_seleccionadas: this.letrasAdivinadas().length,
        errores: this.errores()
      }
    );
  }

  letraUsada(letra: string): boolean {
    return this.letrasAdivinadas().includes(letra);
  }

  volverALobby() {
    this.vista.set('lobby');
  }
}