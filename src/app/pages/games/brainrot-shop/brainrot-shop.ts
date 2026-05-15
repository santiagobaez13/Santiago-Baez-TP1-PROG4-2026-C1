import { Component, OnDestroy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidasService } from '../../../services/partida.service';
import { BRAINROTS, PROBABILIDADES } from './brainrot.data';
import type { Brainrot, BrainrotTablero, Rareza } from './brainrot.data';

// Cuantas copias hay de cada rareza en la pool de fichas
const COPIAS_POR_RAREZA = {
  comun: 24,
  rara: 15,
  epica: 9,
  legendaria: 3,
};

@Component({
  selector: 'app-brainrot-shop',
  imports: [CommonModule],
  templateUrl: './brainrot-shop.html',
  styleUrl: './brainrot-shop.css'
})
export class BrainrotShop implements OnDestroy {

  partidasS = inject(PartidasService);

  // Sonido al fusionar fichas
  private sonidoFusion = new Audio('sounds/fusion.mp3');

  // Musica de fondo del juego
  private musicaFondo = new Audio('sounds/brainrotshopsong.mp3');

  // Sonido individual por brainrot, uso el id como clave
  private sonidos: { [key: number]: HTMLAudioElement } = {
    1:  new Audio('sounds/Noobini Pizzanini.mp3'),
    2:  new Audio('sounds/Tralalero Tralala.mp3'),
    3:  new Audio('sounds/Lirili Larila.mp3'),
    4:  new Audio('sounds/Trippi Troppi.mp3'),
    5:  new Audio('sounds/Ballerina Cappuccina.mp3'),
    6:  new Audio('sounds/Boneca Ambalabu.mp3'),
    7:  new Audio('sounds/Cooki and Milki.mp3'),
    8:  new Audio('sounds/Burguro and Fryuro.mp3'),
    11: new Audio('sounds/Brr Brr Patapim.mp3'),
    12: new Audio('sounds/Chimpanzini Bananini.mp3'),
    13: new Audio('sounds/Hydra Bunny.mp3'),
    14: new Audio('sounds/Bombardiro Crocodilo.mp3'),
    15: new Audio('sounds/Love Love Bear.mp3'),
    16: new Audio('sounds/Frigo Camelo.mp3'),
    17: new Audio('sounds/Strawberry Elephant.mp3'),
    18: new Audio('sounds/Dragon Cannelloni.mp3'),
    20: new Audio('sounds/Griffin.mp3'),
    23: new Audio('sounds/Tung Tung Tung Sahur.mp3'),
    24: new Audio('sounds/La Vacca Saturno Saturnita.mp3'),
    25: new Audio('sounds/Nuclearo Dinossauro.mp3'),
    26: new Audio('sounds/Cappuccino Assassino.mp3'),
    27: new Audio('sounds/Bombombini Gusini.mp3'),
    28: new Audio('sounds/Matteo.mp3'),
  };

  // Variables del juego usando signals para que Angular actualice el HTML automaticamente
  vista = signal<string>('lobby');
  oro = signal<number>(60);
  puntaje = signal<number>(0);
  tiempoRestante = signal<number>(120);
  tablero = signal<BrainrotTablero[]>([]);
  tienda = signal<Brainrot[]>([]);
  uidFusion = signal<string>('');
  maxSlots = 8;
  private teclaListener: any;


  // Pool de fichas disponibles, uso un Map con id del brainrot como clave y cantidad como valor
  pool = new Map<number, number>();
  private intervalTiempo: any;

  // Contador para generar un ID unico a cada ficha del tablero
  private contadorUid = 0;

  // Computed se recalcula solo cuando cambia tiempoRestante
  colorTiempo = computed(() => {
    if (this.tiempoRestante() > 40) return 'verde';
    if (this.tiempoRestante() > 15) return 'amarillo';
    return 'rojo';
  });

  // Computed que calcula los slots vacios del tablero automaticamente
  slotsVacios = computed(() =>
    Array(Math.max(0, this.maxSlots - this.tablero().length)).fill(0)
  );

  // Paro el sonido anterior antes de reproducir para que no se pisen
  private reproducir(audio: HTMLAudioElement) {
    audio.pause();
    audio.currentTime = 0;
    audio.play();
  }

  iniciarJuego() {
    this.oro.set(60);
    this.puntaje.set(0);
    this.tiempoRestante.set(120);
    this.tablero.set([]);
    this.uidFusion.set('');
    this.contadorUid = 0;
    this.inicializarPool();
    this.generarTienda();
    this.vista.set('juego');
    this.iniciarTemporizadores();
    this.musicaFondo.loop = true;
    this.musicaFondo.volume = 0.3;
    this.musicaFondo.play();
    //nueva funcion poder hacer reroll con la tecla D del teclado
    this.teclaListener = (event: KeyboardEvent) => { 
          if (event.key === 'd' || event.key === 'D') {
            this.reroll();
          }
        }
    document.addEventListener('keydown', this.teclaListener);
  }

  // Cargo la pool con las copias disponibles de cada brainrot
  inicializarPool() {
    this.pool = new Map();
    for (const brainrot of BRAINROTS) {
      const copias = COPIAS_POR_RAREZA[brainrot.rareza];
      this.pool.set(brainrot.id, copias);
    }
  }

  iniciarTemporizadores() {
    this.intervalTiempo = setInterval(() => {
      this.tiempoRestante.update(t => t - 1);

      // Oro pasivo cada 10 segundos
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
    this.musicaFondo.pause();
    this.musicaFondo.currentTime = 0;
    document.removeEventListener('keydown', this.teclaListener) ;
    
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

  // Genero 3 brainrots aleatorios respetando las probabilidades de rareza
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

      // Solo muestro brainrots que tengan copias disponibles en la pool
      const disponibles = BRAINROTS.filter(b => b.rareza === rareza && (this.pool.get(b.id) ?? 0) > 0);
      if (disponibles.length === 0) continue;

      const elegido = disponibles[Math.floor(Math.random() * disponibles.length)];
      resultado.push({ ...elegido });
    }
    this.tienda.set([...resultado]);
  }
/// ahora podes comprar en tienda si te falta 1 ficha para completar una de 3 estrellas aunque tengas el maximo de slots ocupado
// comprar un brainrot de la tienda, se fija si tenes oro y espacio o si podes completar una ficha de 3 estrellas, descuenta el oro, actualiza la pool, agrega el brainrot al tablero y chequea si se puede fusionar
  comprar(brainrot: Brainrot, index: number) {
    if (this.oro() < brainrot.costo) return;
    if (this.tablero().length >= this.maxSlots && !this.puedeCompletar(brainrot)) return;
    const disponibles = this.pool.get(brainrot.id) ?? 0;
    if (disponibles <= 0) return;

    this.oro.update(o => o - brainrot.costo);
    this.pool.set(brainrot.id, disponibles - 1);

    // Saco el brainrot comprado de la tienda
    const nuevaTienda = [...this.tienda()];
    nuevaTienda.splice(index, 1);
    if (nuevaTienda.length === 0) {
      this.generarTienda();
    } else {
      this.tienda.set(nuevaTienda);
    }

    // Sumo los puntos del brainrot al puntaje
    this.puntaje.update(p => p + brainrot.puntos);

    // Reproduzco el sonido del brainrot comprado
    const sonido = this.sonidos[brainrot.id];
    if (sonido) this.reproducir(sonido);

    // Creo la ficha con un ID unico usando el contador
    const nueva: BrainrotTablero = {
      uid: 'ficha-' + this.contadorUid++,
      brainrot: { ...brainrot },
      estrellas: 1,
    };

    this.tablero.update(t => [...t, nueva]);
    this.intentarFusion(brainrot.id);
      if (this.tablero().length > this.maxSlots) {
            this.tablero.update(t => t.slice(0, this.maxSlots));
      }


        
    
  }

  vender(slot: BrainrotTablero) {
    // Devuelvo las copias a la pool segun las estrellas de la ficha
    const copiasADevolver = slot.estrellas === 1 ? 1 : slot.estrellas === 2 ? 3 : 9;
    const actual = this.pool.get(slot.brainrot.id) ?? 0;
    this.pool.set(slot.brainrot.id, actual + copiasADevolver);

    // Devuelvo el oro segun las estrellas
    if (slot.estrellas === 1) this.oro.update(o => o + slot.brainrot.costo);
    if (slot.estrellas === 2) this.oro.update(o => o + slot.brainrot.costo * 3);
    if (slot.estrellas === 3) this.oro.update(o => o + slot.brainrot.costo * 9);

    // Resto los puntos que aportaba esta ficha
    const puntosARestar = this.puntosAlVender(slot);
    this.puntaje.update(p => Math.max(0, p - puntosARestar));

    this.tablero.update(t => t.filter(b => b.uid !== slot.uid));
  }

  reroll() {
    if (this.oro() < 2) return;
    this.oro.update(o => o - 2);
    this.generarTienda();
  }

  // Si hay 3 fichas iguales del mismo nivel, las fusiono en una de nivel superior
  intentarFusion(brainrotId: number) {
    const de1estrella = this.tablero().filter(
      b => b.brainrot.id === brainrotId && b.estrellas === 1
    );

    if (de1estrella.length >= 3) {
      const ids = de1estrella.slice(0, 3).map(b => b.uid);

      const fusionado: BrainrotTablero = {
        uid: 'ficha-' + this.contadorUid++,
        brainrot: de1estrella[0].brainrot,
        estrellas: 2,
      };

      this.tablero.update(t => [...t.filter(b => !ids.includes(b.uid)), fusionado]);
      this.puntaje.update(p => p + de1estrella[0].brainrot.puntos * 2);
      this.oro.update(o => o + de1estrella[0].brainrot.costo * 3);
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
        uid: 'ficha-' + this.contadorUid++,
        brainrot: de2estrellas[0].brainrot,
        estrellas: 3,
      };

      this.tablero.update(t => [...t.filter(b => !ids.includes(b.uid)), fusionado]);
      this.puntaje.update(p => p + de2estrellas[0].brainrot.puntos * 5);
      this.oro.update(o => o + de2estrellas[0].brainrot.costo * 9);
      this.reproducir(this.sonidoFusion);
      this.uidFusion.set(fusionado.uid);
      setTimeout(() => this.uidFusion.set(''), 600);
      this.intentarFusion(brainrotId);
    }
  }

  // Devuelve un array con N elementos para poder iterar las estrellas en el HTML
  getEstrellas(n: 1 | 2 | 3): number[] {
    return Array(n).fill(0);
  }

  // Calculo cuantos puntos se pierden al vender segun las estrellas
  puntosAlVender(slot: BrainrotTablero): number {
    if (slot.estrellas === 1) return slot.brainrot.puntos;
    if (slot.estrellas === 2) return slot.brainrot.puntos * 5;
    return slot.brainrot.puntos * 32;
  }

  // Calculo cuanto oro se recupera al vender segun las estrellas
  oroAlVender(slot: BrainrotTablero): number {
    if (slot.estrellas === 1) return slot.brainrot.costo;
    if (slot.estrellas === 2) return slot.brainrot.costo * 3;
    return slot.brainrot.costo * 9;
  }

volverALobby() {
  clearInterval(this.intervalTiempo);
  this.musicaFondo.pause();
  this.musicaFondo.currentTime = 0;
  document.removeEventListener('keydown', this.teclaListener);
  this.vista.set('lobby');
}
  /// hotfix: a pedido feedback de la comunidad se agrega la funcionalidad de que si en tienda tenes el que completaria un 3 estrellas podes comprarlo aunque tengas el maximo de slots, para que no se te trabe la partida y puedas seguir jugando, ademas de que es una estrategia interesante a implementar
puedeCompletar(brainrot: Brainrot): boolean {
  const en1estrella = this.tablero().filter(
    b => b.brainrot.id === brainrot.id && b.estrellas === 1
  ).length;
  return en1estrella >= 2;
}

  // Limpio el intervalo y la musica cuando el componente se destruye
  ngOnDestroy() {
    clearInterval(this.intervalTiempo);
    this.musicaFondo.pause();
    document.removeEventListener('keydown', this.teclaListener);

  }
}