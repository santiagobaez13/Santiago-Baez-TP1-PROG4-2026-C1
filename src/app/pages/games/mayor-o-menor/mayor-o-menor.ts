import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidasService } from '../../../services/partida.service';

@Component({
  selector: 'app-mayor-o-menor',
  imports: [CommonModule],
  templateUrl: './mayor-o-menor.html',
  styleUrl: './mayor-o-menor.css'
})
export class MayorOMenor implements OnInit {

  partidasS = inject(PartidasService);

  vista: string = 'lobby';

  cartas = [
    { nombre: 'as', valor: 1 },
    { nombre: 'dos', valor: 2 },
    { nombre: 'tres', valor: 3 },
    { nombre: 'cuatro', valor: 4 },
    { nombre: 'cinco', valor: 5 },
    { nombre: 'seis', valor: 6 },
    { nombre: 'siete', valor: 7 },
    { nombre: 'ocho', valor: 8 },
    { nombre: 'nueve', valor: 9 },
    { nombre: 'diez', valor: 10 },
    { nombre: 'jota', valor: 11 },
    { nombre: 'reina', valor: 12 },
    { nombre: 'rey', valor: 13 },
  ];

  mazo: { nombre: string, valor: number }[] = [];
  cartaActual: { nombre: string, valor: number } | null = null;
  cartaAnterior: { nombre: string, valor: number } | null = null;
  puntaje: number = 0;
  acertadas: number = 0;
  falladas: number = 0;
  turno: number = 0;
  estado: string = 'jugando';
  tiempoInicio: number = 0;
  resultado: string = '';

  ngOnInit() {}

  iniciarJuego() {
    this.mazo = [...this.cartas].sort(() => Math.random() - 0.5);
    this.cartaActual = this.mazo[0];
    this.turno = 0;
    this.puntaje = 0;
    this.acertadas = 0;
    this.falladas = 0;
    this.estado = 'jugando';
    this.resultado = '';
    this.cartaAnterior = null;
    this.tiempoInicio = Date.now();
    this.vista = 'juego';
  }

  elegir(eleccion: 'mayor' | 'menor') {
    if (this.estado !== 'jugando') return;
    if (this.turno >= this.mazo.length - 1) return;

    const siguiente = this.mazo[this.turno + 1];
    const actual = this.mazo[this.turno];

    const esMayor = siguiente.valor > actual.valor;
    const esMenor = siguiente.valor < actual.valor;

    let acerto = false;
    if (eleccion === 'mayor' && esMayor) acerto = true;
    if (eleccion === 'menor' && esMenor) acerto = true;

    if (acerto) {
      this.puntaje += 100;
      this.acertadas++;
      this.resultado = '¡Correcto!';
    } else {
      this.falladas++;
      this.resultado = 'Incorrecto';
    }

    this.turno++;
    this.cartaAnterior = actual;
    this.cartaActual = siguiente;

    if (this.turno >= this.mazo.length - 1) {
      this.estado = 'terminado';
      this.guardar();
    }
  }

  async guardar() {
    const duracion = Math.floor((Date.now() - this.tiempoInicio) / 1000);
    await this.partidasS.guardarPartida(
      'mayor-o-menor',
      'terminado',
      this.puntaje,
      duracion,
      {
        cartas_acertadas: this.acertadas,
        cartas_falladas: this.falladas,
        total_cartas: this.mazo.length
      }
    );
  }

  volverALobby() {
    this.vista = 'lobby';
  }
}