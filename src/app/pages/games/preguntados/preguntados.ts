import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PartidasService } from '../../../services/partida.service';
import { HeroService, Heroe } from '../../../services/hero.service';

interface Pregunta {
  tipo: 'imagen' | 'editorial';
  enunciado: string;
  imagen: string;
  opciones: string[];
  respuestaCorrecta: string;
}

@Component({
  selector: 'app-preguntados',
  imports: [CommonModule],
  templateUrl: './preguntados.html',
  styleUrl: './preguntados.css'
})
export class Preguntados implements OnInit, OnDestroy {

  partidasS = inject(PartidasService);
  heroService = inject(HeroService);

  // Tiempo en segundos que tiene el jugador para responder cada pregunta
  readonly TIEMPO_POR_PREGUNTA = 15;

  vista: string = 'lobby';
  heroes: Heroe[] = [];
  preguntas: Pregunta[] = [];
  preguntaActual: number = 0;
  respuestaSeleccionada: string = '';
  tiempoAgotado: boolean = false;
  aciertos: number = 0;
  puntaje: number = 0;
  estado: string = 'jugando';
  tiempoInicio: number = 0;
  cargando: boolean = false;
  totalPreguntas: number = 10;
  tiempoPregunta: number = 15;

  private tiempoPreguntaInicio = 0;
  private intervalPregunta: any;

  ngOnInit() {
    // Precargo los heroes al iniciar el componente
    this.heroService.cargarHeroes();
  }

  async iniciarJuego() {
    this.cargando = true;
    this.heroService.cargarHeroes();
    this.heroes = this.heroService.heroes();
    this.cargando = false;

    this.generarPreguntas();
    this.preguntaActual = 0;
    this.aciertos = 0;
    this.puntaje = 0;
    this.estado = 'jugando';
    this.respuestaSeleccionada = '';
    this.tiempoAgotado = false;
    this.tiempoInicio = Date.now();
    this.vista = 'juego';
    this.iniciarTimerPregunta();
  }

  // Inicio el timer de cada pregunta
  iniciarTimerPregunta() {
    clearInterval(this.intervalPregunta);
    this.tiempoPreguntaInicio = Date.now();
    this.tiempoPregunta = this.TIEMPO_POR_PREGUNTA;

    this.intervalPregunta = setInterval(() => {
      const transcurrido = Math.floor((Date.now() - this.tiempoPreguntaInicio) / 1000);
      this.tiempoPregunta = Math.max(0, this.TIEMPO_POR_PREGUNTA - transcurrido);

      // Si se acaba el tiempo marco la pregunta como agotada y paso a la siguiente
      if (this.tiempoPregunta <= 0) {
        clearInterval(this.intervalPregunta);
        this.tiempoAgotado = true;
        this.respuestaSeleccionada = 'timeout';
        setTimeout(() => this.siguientePregunta(), 1000);
      }
    }, 200);
  }

  // Mezclo un array y devuelvo la cantidad pedida
  aleatorio(arr: any[], cantidad: number): any[] {
    return [...arr].sort(() => Math.random() - 0.5).slice(0, cantidad);
  }

  // Genero las 10 preguntas mezclando imagen y editorial
  generarPreguntas() {
    const seleccionados = this.aleatorio(this.heroes, this.totalPreguntas);
    this.preguntas = seleccionados.map((heroe, i) => {
      if (i % 2 === 0) return this.preguntaImagen(heroe);
      else return this.preguntaEditorial(heroe);
    });
  }

  // Pregunta de identificar al personaje por imagen
  preguntaImagen(heroe: Heroe): Pregunta {
    const incorrectos = this.aleatorio(
      this.heroes.filter(h => h.id !== heroe.id), 3
    ).map(h => h.name);
    return {
      tipo: 'imagen',
      enunciado: '¿Quién es este personaje?',
      imagen: heroe.images.md,
      opciones: this.aleatorio([heroe.name, ...incorrectos], 4),
      respuestaCorrecta: heroe.name
    };
  }

  // Pregunta de adivinar la editorial del personaje
  preguntaEditorial(heroe: Heroe): Pregunta {
    return {
      tipo: 'editorial',
      enunciado: `¿A qué editorial pertenece ${heroe.name}?`,
      imagen: heroe.images.md,
      opciones: ['Marvel Comics', 'DC Comics'],
      respuestaCorrecta: heroe.biography.publisher
    };
  }

  // Al seleccionar calculo el puntaje segun el tiempo que tardo en responder
  seleccionarRespuesta(opcion: string) {
    if (this.respuestaSeleccionada) return;
    clearInterval(this.intervalPregunta);
    this.respuestaSeleccionada = opcion;

    if (opcion === this.preguntas[this.preguntaActual].respuestaCorrecta) {
      const tiempoUsado = (Date.now() - this.tiempoPreguntaInicio) / 1000;
      const puntos = Math.max(10, Math.floor(100 * (1 - tiempoUsado / this.TIEMPO_POR_PREGUNTA)));
      this.aciertos++;
      this.puntaje += puntos;
    }
  }

  siguientePregunta() {
    this.respuestaSeleccionada = '';
    this.tiempoAgotado = false;
    if (this.preguntaActual < this.totalPreguntas - 1) {
      this.preguntaActual++;
      this.iniciarTimerPregunta();
    } else {
      this.estado = 'finalizado';
      this.guardar();
    }
  }

  async guardar() {
    clearInterval(this.intervalPregunta);
    const duracion = Math.floor((Date.now() - this.tiempoInicio) / 1000);
    await this.partidasS.guardarPartida(
      'preguntados',
      this.aciertos >= this.totalPreguntas / 2 ? 'gano' : 'perdio',
      this.puntaje,
      duracion,
      {
        aciertos: this.aciertos,
        total_preguntas: this.totalPreguntas,
        errores: this.totalPreguntas - this.aciertos
      }
    );
  }

  get pregunta(): Pregunta {
    return this.preguntas[this.preguntaActual];
  }

  esCorrecta(opcion: string): boolean {
    return this.respuestaSeleccionada !== '' && opcion === this.pregunta.respuestaCorrecta;
  }

  esIncorrecta(opcion: string): boolean {
    return this.respuestaSeleccionada === opcion && opcion !== this.pregunta.respuestaCorrecta;
  }

  volverALobby() {
    clearInterval(this.intervalPregunta);
    this.vista = 'lobby';
  }

  ngOnDestroy() {
    clearInterval(this.intervalPregunta);
  }
}