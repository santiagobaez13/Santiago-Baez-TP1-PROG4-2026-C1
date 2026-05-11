import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidasService } from '../../services/partida.service';

@Component({
  selector: 'app-ranking',
  imports: [CommonModule],
  templateUrl: './ranking.html',
  styleUrl: './ranking.css'
})
export class Ranking implements OnInit {

  partidasS = inject(PartidasService);

  juegos = ['brainrot-shop', 'preguntados', 'ahorcado', 'mayor-o-menor'];
  juegoActivo = signal<string>('brainrot-shop');
  ranking = signal<any[]>([]);
  cargando = signal<boolean>(false);

  juegoNombres: Record<string, string> = {
    'brainrot-shop': '🛒 Brainrot Shop',
    'preguntados':   '❓ Preguntados',
    'ahorcado':      '💀 Ahorcado',
    'mayor-o-menor': '🃏 Mayor o Menor',
  };

  async ngOnInit() {
    await this.cargarRanking(this.juegoActivo());
  }

  async seleccionarJuego(juego: string) {
    this.juegoActivo.set(juego);
    await this.cargarRanking(juego);
  }

  async cargarRanking(juego: string) {
    this.cargando.set(true);
    const data = await this.partidasS.obtenerRanking(juego);
    this.ranking.set(data);
    this.cargando.set(false);
  }
}