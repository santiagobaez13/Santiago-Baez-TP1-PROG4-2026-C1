import { Component, OnDestroy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidasService } from '../../../services/partida.service';
import { BRAINROTS, PROBABILIDADES } from './brainrot.data';
import type { Brainrot, BrainrotTablero, Rareza } from './brainrot.data';

const COPIAS_POR_RAREZA: Record<Rareza, number> = {
  comun: 24,
  rara: 15,
  epica: 9,
  legendaria: 3,
};

const ORO_VENTA: Record<1 | 2 | 3, (costo: number) => number> = {
  1: (costo) => costo,
  2: (costo) => costo * 3,
  3: (costo) => costo * 9,
};

const PUNTOS_VENTA: Record<1 | 2 | 3, (puntos: number) => number> = {
  1: (puntos) => puntos,
  2: (puntos) => puntos * 3 + puntos * 2,
  3: (puntos) => puntos * 9 + puntos * 2 * 3 + puntos * 5,
};

const BONUS_FUSION: Record<2 | 3, (puntos: number) => number> = {
  2: (puntos) => puntos * 2,
  3: (puntos) => puntos * 5,
};

@Component({
  selector: 'app-brainrot-shop',
  imports: [CommonModule],
  templateUrl: './brainrot-shop.html',
  styleUrl: './brainrot-shop.css'
})
export class BrainrotShop implements OnDestroy {

  partidasS = inject(PartidasService);
  private sonidoFusion = new Audio('sounds/fusion.mp3');

  vista = signal<string>('lobby');
  oro = signal<number>(60);
  puntaje = signal<number>(0);
  tiempoRestante = signal<number>(120);
  tablero = signal<BrainrotTablero[]>([]);
  tienda = signal<Brainrot[]>([]);
  uidFusion = signal<string>('');
  maxSlots = 8;

  pool = new Map<number, number>();
  private intervalTiempo: any;

  colorTiempo = computed(() => {
    if (this.tiempoRestante() > 40) return 'verde';
    if (this.tiempoRestante() > 15) return 'amarillo';
    return 'rojo';
  });

  slotsVacios = computed(() =>
    Array(Math.max(0, this.maxSlots - this.tablero().length)).fill(0)
  );

  private reproducir(audio: HTMLAudioElement) {
    audio.currentTime = 0;
    audio.play();
  }

  iniciarJuego() {
    this.oro.set(60);
    this.puntaje.set(0);
    this.tiempoRestante.set(120);
    this.tablero.set([]);
    this.uidFusion.set('');
    this.inicializarPool();
    this.generarTienda();
    this.vista.set('juego');
    this.iniciarTemporizadores();
  }

  inicializarPool() {
    this.pool = new Map();
    for (const brainrot of BRAINROTS) {
      this.pool.set(brainrot.id, COPIAS_POR_RAREZA[brainrot.rareza]);
    }
  }

  iniciarTemporizadores() {
    this.intervalTiempo = setInterval(() => {
      this.tiempoRestante.update(t => t - 1);

      if (this.tiempoRestante() % 10 === 0 && this.tiempoRestante() > 0) {
        this.oro.update(o => o + 5);
      }

      if (this.tiempoRestante() <= 0) {
        clearInterval(this.intervalTiempo);
        this.vista.set('resultado');
        this.guardarPartida();
      }
    }, 1000);
  }

  terminarPartida() {
    clearInterval(this.intervalTiempo);
    this.vista.set('resultado');
    this.guardarPartida();
  }

  guardarPartida() {
    const duracion = 120 - this.tiempoRestante();
    this.partidasS.guardarPartida(
      'brainrot-shop',
      'finalizo',
      this.puntaje(),
      duracion,
      {
        oro_sobrante: this.oro(),
        brainrots_en_tablero: this.tablero().length,
      }
    );
  }

  generarTienda() {
    const resultado: Brainrot[] = [];
    for (let i = 0; i < 3; i++) {
      const rand = Math.random();
      let rareza: Rareza;
      if (rand < PROBABILIDADES.legendaria) {
        rareza = 'legendaria';
      } else if (rand < PROBABILIDADES.legendaria + PROBABILIDADES.epica) {
        rareza = 'epica';
      } else if (rand < PROBABILIDADES.legendaria + PROBABILIDADES.epica + PROBABILIDADES.rara) {
        rareza = 'rara';
      } else {
        rareza = 'comun';
      }

      const pool = BRAINROTS.filter(b => b.rareza === rareza && (this.pool.get(b.id) ?? 0) > 0);
      if (pool.length === 0) continue;

      const elegido = pool[Math.floor(Math.random() * pool.length)];
      resultado.push({ ...elegido });
    }
    this.tienda.set([...resultado]);
  }

  comprar(brainrot: Brainrot, index: number) {
    if (this.oro() < brainrot.costo || this.tablero().length >= this.maxSlots) return;

    const disponibles = this.pool.get(brainrot.id) ?? 0;
    if (disponibles <= 0) return;

    this.oro.update(o => o - brainrot.costo);
    this.pool.set(brainrot.id, disponibles - 1);

    const nuevaTienda = [...this.tienda()];
    nuevaTienda.splice(index, 1);
    if (nuevaTienda.length === 0) {
      this.generarTienda();
    } else {
      this.tienda.set(nuevaTienda);
    }

    this.puntaje.update(p => p + brainrot.puntos);

    const nueva: BrainrotTablero = {
      uid: crypto.randomUUID(),
      brainrot: { ...brainrot },
      estrellas: 1,
    };

    this.tablero.update(t => [...t, nueva]);
    this.intentarFusion(brainrot.id);
  }

  vender(slot: BrainrotTablero) {
    const copiasADevolver = slot.estrellas === 1 ? 1 : slot.estrellas === 2 ? 3 : 9;
    const actual = this.pool.get(slot.brainrot.id) ?? 0;
    this.pool.set(slot.brainrot.id, actual + copiasADevolver);

    this.oro.update(o => o + ORO_VENTA[slot.estrellas](slot.brainrot.costo));
    this.puntaje.update(p => Math.max(0, p - PUNTOS_VENTA[slot.estrellas](slot.brainrot.puntos)));
    this.tablero.update(t => t.filter(b => b.uid !== slot.uid));
  }

  reroll() {
    if (this.oro() < 2) return;
    this.oro.update(o => o - 2);
    this.generarTienda();
  }

  intentarFusion(brainrotId: number) {
    const de1estrella = this.tablero().filter(
      b => b.brainrot.id === brainrotId && b.estrellas === 1
    );

    if (de1estrella.length >= 3) {
      const ids = de1estrella.slice(0, 3).map(b => b.uid);
      const fusionado: BrainrotTablero = {
        uid: crypto.randomUUID(),
        brainrot: de1estrella[0].brainrot,
        estrellas: 2,
      };

      this.tablero.update(t => [...t.filter(b => !ids.includes(b.uid)), fusionado]);
      this.puntaje.update(p => p + BONUS_FUSION[2](de1estrella[0].brainrot.puntos));
      this.oro.update(o => o + ORO_VENTA[2](de1estrella[0].brainrot.costo));
      this.reproducir(this.sonidoFusion);
      this.uidFusion.set(fusionado.uid);
      setTimeout(() => this.uidFusion.set(''), 600);
      this.intentarFusion(brainrotId);
      return;
    }

    const de2estrellas = this.tablero().filter(
      b => b.brainrot.id === brainrotId && b.estrellas === 2
    );

    if (de2estrellas.length >= 3) {
      const ids = de2estrellas.slice(0, 3).map(b => b.uid);
      const fusionado: BrainrotTablero = {
        uid: crypto.randomUUID(),
        brainrot: de2estrellas[0].brainrot,
        estrellas: 3,
      };

      this.tablero.update(t => [...t.filter(b => !ids.includes(b.uid)), fusionado]);
      this.puntaje.update(p => p + BONUS_FUSION[3](de2estrellas[0].brainrot.puntos));
      this.oro.update(o => o + ORO_VENTA[3](de2estrellas[0].brainrot.costo));      this.reproducir(this.sonidoFusion);
      this.uidFusion.set(fusionado.uid);
      setTimeout(() => this.uidFusion.set(''), 600);
      this.intentarFusion(brainrotId);
    }
  }

  getEstrellas(n: 1 | 2 | 3): number[] {
    return Array(n).fill(0);
  }

  puntosAlVender(slot: BrainrotTablero): number {
    return PUNTOS_VENTA[slot.estrellas](slot.brainrot.puntos);
  }

  oroAlVender(slot: BrainrotTablero): number {
    return ORO_VENTA[slot.estrellas](slot.brainrot.costo);
  }

  volverALobby() {
    clearInterval(this.intervalTiempo);
    this.vista.set('lobby');
  }

  ngOnDestroy() {
    clearInterval(this.intervalTiempo);
  }
}