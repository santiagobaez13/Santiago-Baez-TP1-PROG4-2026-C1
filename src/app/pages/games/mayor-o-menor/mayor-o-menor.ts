import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidasService } from '../../../services/partida.service';

@Component({
  selector: 'app-mayor-o-menor',
  imports: [CommonModule],
  templateUrl: './mayor-o-menor.html',
  styleUrl: './mayor-o-menor.css'
})
export class MayorOMenor {

  partidasS = inject(PartidasService);

  private readonly cartas = [
    { nombre: 'as',     valor: 1  },
    { nombre: 'dos',    valor: 2  },
    { nombre: 'tres',   valor: 3  },
    { nombre: 'cuatro', valor: 4  },
    { nombre: 'cinco',  valor: 5  },
    { nombre: 'seis',   valor: 6  },
    { nombre: 'siete',  valor: 7  },
    { nombre: 'ocho',   valor: 8  },
    { nombre: 'nueve',  valor: 9  },
    { nombre: 'diez',   valor: 10 },
    { nombre: 'jota',   valor: 11 },
    { nombre: 'reina',  valor: 12 },
    { nombre: 'rey',    valor: 13 },
  ];

  vista = signal<string>('lobby');
  mazo = signal<{ nombre: string, valor: number }[]>([]);
  cartaActual = signal<{ nombre: string, valor: number } | null>(null);
  cartaAnterior = signal<{ nombre: string, valor: number } | null>(null);
  puntaje = signal<number>(0);
  acertadas = signal<number>(0);
  falladas = signal<number>(0);
  turno = signal<number>(0);
  estado = signal<string>('jugando');
  resultado = signal<string>('');
  private tiempoInicio = 0;

  // Computed — progreso de cartas
  progreso = computed(() =>
    `${this.turno()} / ${this.mazo().length - 1}`
  );

  iniciarJuego() {
    const mazoMezclado = [...this.cartas].sort(() => Math.random() - 0.5);
    this.mazo.set(mazoMezclado);
    this.cartaActual.set(mazoMezclado[0]);
    this.cartaAnterior.set(null);
    this.turno.set(0);
    this.puntaje.set(0);
    this.acertadas.set(0);
    this.falladas.set(0);
    this.estado.set('jugando');
    this.resultado.set('');
    this.tiempoInicio = Date.now();
    this.vista.set('juego');
  }

  elegir(eleccion: 'mayor' | 'menor') {
    if (this.estado() !== 'jugando') return;
    if (this.turno() >= this.mazo().length - 1) return;

    const actual = this.mazo()[this.turno()];
    const siguiente = this.mazo()[this.turno() + 1];

    const esMayor = siguiente.valor > actual.valor;
    const esMenor = siguiente.valor < actual.valor;

    const acerto = (eleccion === 'mayor' && esMayor) || (eleccion === 'menor' && esMenor);

    if (acerto) {
      this.puntaje.update(p => p + 100);
      this.acertadas.update(a => a + 1);
      this.resultado.set('¡Correcto!');
    } else {
      this.falladas.update(f => f + 1);
      this.resultado.set('Incorrecto');
    }

    this.cartaAnterior.set(actual);
    this.cartaActual.set(siguiente);
    this.turno.update(t => t + 1);

    if (this.turno() >= this.mazo().length - 1) {
      this.estado.set('terminado');
      this.guardar();
    }
  }

  async guardar() {
    const duracion = Math.floor((Date.now() - this.tiempoInicio) / 1000);
    await this.partidasS.guardarPartida(
      'mayor-o-menor',
      'terminado',
      this.puntaje(),
      duracion,
      {
        cartas_acertadas: this.acertadas(),
        cartas_falladas: this.falladas(),
        total_cartas: this.mazo().length
      }
    );
  }

  volverALobby() {
    this.vista.set('lobby');
  }
}