import { Component, OnDestroy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidasService } from '../../../services/partida.service';

@Component({
  selector: 'app-ahorcado',
  imports: [CommonModule],
  templateUrl: './ahorcado.html',
  styleUrl: './ahorcado.css'
})
export class Ahorcado implements OnDestroy {

  partidasS = inject(PartidasService);

  private readonly palabras: { palabra: string; categoria: string; pista: string }[] = [
    { palabra: 'pikachu',      categoria: 'Videojuego / Anime', pista: 'El pokemon mas famoso del mundo' },
    { palabra: 'goku',         categoria: 'Anime',              pista: 'Protagonista de Dragon Ball' },
    { palabra: 'naruto',       categoria: 'Anime',              pista: 'El ninja que quiere ser hokage' },
    { palabra: 'zelda',        categoria: 'Videojuego',         pista: 'Princesa del reino de Hyrule' },
    { palabra: 'mario',        categoria: 'Videojuego',         pista: 'Fontanero italiano de Nintendo' },
    { palabra: 'batman',       categoria: 'Comics DC',          pista: 'El caballero de la noche' },
    { palabra: 'spiderman',    categoria: 'Comics Marvel',      pista: 'El amigable vecino' },
    { palabra: 'thanos',       categoria: 'Comics Marvel',      pista: 'Queria eliminar la mitad del universo' },
    { palabra: 'gandalf',      categoria: 'Fantasia',           pista: 'Mago de El Senor de los Anillos' },
    { palabra: 'frodo',        categoria: 'Fantasia',           pista: 'El hobbit portador del anillo' },
    { palabra: 'yoda',         categoria: 'Star Wars',          pista: 'Maestro Jedi de 900 anos' },
    { palabra: 'skywalker',    categoria: 'Star Wars',          pista: 'Apellido del heroe de la galaxia' },
    { palabra: 'wolverine',    categoria: 'Comics Marvel',      pista: 'Mutante con garras de adamantium' },
    { palabra: 'deadpool',     categoria: 'Comics Marvel',      pista: 'El mercenario bocazas' },
    { palabra: 'thor',         categoria: 'Comics Marvel',      pista: 'Dios del trueno con su martillo' },
    { palabra: 'vegeta',       categoria: 'Anime',              pista: 'Principe de los saiyajins' },
    { palabra: 'luffy',        categoria: 'Anime',              pista: 'Capitan de los Sombrero de Paja' },
    { palabra: 'sasuke',       categoria: 'Anime',              pista: 'Rival de Naruto del clan Uchiha' },
    { palabra: 'geralt',       categoria: 'Videojuego',         pista: 'El brujo de Rivia' },
    { palabra: 'link',         categoria: 'Videojuego',         pista: 'Heroe de Hyrule con tunica verde' },
    { palabra: 'kirby',        categoria: 'Videojuego',         pista: 'Personaje rosa que absorbe enemigos' },
    { palabra: 'samus',        categoria: 'Videojuego',         pista: 'Cazarrecompensas de Metroid' },
    { palabra: 'masterchief',  categoria: 'Videojuego',         pista: 'Soldado espartano de Halo' },
    { palabra: 'bowser',       categoria: 'Videojuego',         pista: 'El villain principal de Mario' },
    { palabra: 'minecraft',    categoria: 'Videojuego',         pista: 'Juego de bloques mas vendido del mundo' },
    { palabra: 'fortnite',     categoria: 'Videojuego',         pista: 'Battle royale de Epic Games' },
    { palabra: 'witcher',      categoria: 'Videojuego',         pista: 'Saga de rol del brujo Geralt' },
    { palabra: 'skyrim',       categoria: 'Videojuego',         pista: 'Tierra de los nords y dragones' },
    { palabra: 'hogwarts',     categoria: 'Fantasia',           pista: 'Escuela de magia de Harry Potter' },
    { palabra: 'voldemort',    categoria: 'Fantasia',           pista: 'El que no debe ser nombrado' },
    { palabra: 'hermione',     categoria: 'Fantasia',           pista: 'La mejor amiga de Harry Potter' },
    { palabra: 'dumbledore',   categoria: 'Fantasia',           pista: 'Director de Hogwarts' },
    { palabra: 'morpheus',     categoria: 'Pelicula',           pista: 'Te ofrece la pastilla roja o azul' },
    { palabra: 'inception',    categoria: 'Pelicula',           pista: 'Pelicula de suenos dentro de suenos' },
    { palabra: 'terminator',   categoria: 'Pelicula',           pista: 'Robot asesino del futuro' },
    { palabra: 'avatar',       categoria: 'Pelicula',           pista: 'Planeta Pandora con los Navi' },
    { palabra: 'ironman',      categoria: 'Comics Marvel',      pista: 'Multimillonario con armadura' },
    { palabra: 'superman',     categoria: 'Comics DC',          pista: 'El hombre de acero de Krypton' },
    { palabra: 'loki',         categoria: 'Comics Marvel',      pista: 'Dios del engano hermano de Thor' },
    { palabra: 'gohan',        categoria: 'Anime',              pista: 'Hijo de Goku que supero a su padre' },
    { palabra: 'piccolo',      categoria: 'Anime',              pista: 'Namekiano verde mentor de Gohan' },
    { palabra: 'chopper',      categoria: 'Anime',              pista: 'Doctor reno de los Sombrero de Paja' },
    { palabra: 'zoro',         categoria: 'Anime',              pista: 'El espadachin de tres sables' },
    { palabra: 'daredevil',    categoria: 'Comics Marvel',      pista: 'Abogado ciego que lucha en Hell Kitchen' },
    { palabra: 'nintendo',     categoria: 'Videojuego',         pista: 'Empresa japonesa creadora de Mario' },
    { palabra: 'playstation',  categoria: 'Videojuego',         pista: 'Consola de Sony' },
    { palabra: 'gameboy',      categoria: 'Videojuego',         pista: 'Primera consola portatil de Nintendo' },
    { palabra: 'overwatch',    categoria: 'Videojuego',         pista: 'Shooter de heroes de Blizzard' },
    { palabra: 'diablo',       categoria: 'Videojuego',         pista: 'RPG de mazmorras de Blizzard' },
    { palabra: 'warcraft',     categoria: 'Videojuego',         pista: 'Saga de estrategia de Blizzard' },
    { palabra: 'cyberpunk',    categoria: 'Videojuego',         pista: 'Ciudad futurista Night City' },
  ];

  vista = signal<string>('lobby');
  palabra = signal<string>('');
  categoriaActual = signal<string>('');
  pistaActual = signal<string>('');
  letrasAdivinadas = signal<string[]>([]);
  errores = signal<number>(0);
  estado = signal<string>('jugando');
  puntaje = signal<number>(0);
  vidas = signal<number>(5);
  tiempoRestante = signal<number>(60);
  palabrasAdivinadas = signal<number>(0);

  private tiempoPalabraInicio = 0;
  private intervalTiempo: any;

  readonly maxErrores = 6;
  readonly abecedario = 'abcdefghijklmnñopqrstuvwxyz'.split('');

  // Muestra las letras adivinadas y guiones para las que faltan
  palabraMostrada = computed(() =>
    this.palabra().split('').map(l => this.letrasAdivinadas().includes(l) ? l : '_')
  );

  // Color del timer segun el tiempo restante
  colorTiempo = computed(() => {
    if (this.tiempoRestante() > 30) return 'verde';
    if (this.tiempoRestante() > 10) return 'amarillo';
    return 'rojo';
  });

  iniciarJuego() {
    this.puntaje.set(0);
    this.vidas.set(5);
    this.tiempoRestante.set(60);
    this.palabrasAdivinadas.set(0);
    this.estado.set('jugando');
    this.vista.set('juego');
    this.nuevaPalabra();
    this.iniciarTimer();
  }

  iniciarTimer() {
    this.intervalTiempo = setInterval(() => {
      this.tiempoRestante.update(t => t - 1);
      if (this.tiempoRestante() <= 0) {
        clearInterval(this.intervalTiempo);
        this.estado.set('finalizado');
        this.guardar();
      }
    }, 1000);
  }

  // Carga una palabra aleatoria con su categoria y pista
  nuevaPalabra() {
    const item = this.palabras[Math.floor(Math.random() * this.palabras.length)];
    this.palabra.set(item.palabra);
    this.categoriaActual.set(item.categoria);
    this.pistaActual.set(item.pista);
    this.letrasAdivinadas.set([]);
    this.errores.set(0);
    this.tiempoPalabraInicio = Date.now();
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
      // Calculo bonus de velocidad y sumo al puntaje
      const tiempoUsado = Math.floor((Date.now() - this.tiempoPalabraInicio) / 1000);
      const bonusTiempo = Math.max(0, 200 - tiempoUsado * 10);
      const puntosPalabra = 100 + bonusTiempo;
      this.puntaje.update(p => p + puntosPalabra);
      this.palabrasAdivinadas.update(n => n + 1);
      this.nuevaPalabra();
      return;
    }

    if (this.errores() >= this.maxErrores) {
      // Perdiste esta palabra, resto una vida
      this.vidas.update(v => v - 1);
      if (this.vidas() <= 0) {
        // Sin vidas, termina la partida
        clearInterval(this.intervalTiempo);
        this.estado.set('finalizado');
        this.guardar();
      } else {
        // Todavia tenes vidas, nueva palabra
        this.nuevaPalabra();
      }
    }
  }

  async guardar() {
    const duracion = 60 - this.tiempoRestante();
    await this.partidasS.guardarPartida(
      'ahorcado',
      this.estado(),
      this.puntaje(),
      duracion,
      {
        palabras_adivinadas: this.palabrasAdivinadas(),
        vidas_restantes: this.vidas(),
      }
    );
  }

  letraUsada(letra: string): boolean {
    return this.letrasAdivinadas().includes(letra);
  }

  volverALobby() {
    clearInterval(this.intervalTiempo);
    this.vista.set('lobby');
  }

  ngOnDestroy() {
    clearInterval(this.intervalTiempo);
  }
}