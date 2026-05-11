import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { firstValueFrom } from 'rxjs';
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
export class Preguntados implements OnInit {

  partidasS = inject(PartidasService);
  heroService = inject(HeroService);

  vista: string = 'lobby';
  heroes: Heroe[] = [];
  preguntas: Pregunta[] = [];
  preguntaActual: number = 0;
  respuestaSeleccionada: string = '';
  aciertos: number = 0;
  puntaje: number = 0;
  estado: string = 'jugando';
  tiempoInicio: number = 0;
  cargando: boolean = false;
  totalPreguntas: number = 10;

  ngOnInit() {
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
    this.tiempoInicio = Date.now();
    this.vista = 'juego';
  }

  aleatorio(arr: any[], cantidad: number): any[] {
    return [...arr].sort(() => Math.random() - 0.5).slice(0, cantidad);
  }

  generarPreguntas() {
    const seleccionados = this.aleatorio(this.heroes, this.totalPreguntas);
    this.preguntas = seleccionados.map((heroe, i) => {
      if (i % 2 === 0) {
        return this.preguntaImagen(heroe);
      } else {
        return this.preguntaEditorial(heroe);
      }
    });
  }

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

  preguntaEditorial(heroe: Heroe): Pregunta {
    return {
      tipo: 'editorial',
      enunciado: `¿A qué editorial pertenece ${heroe.name}?`,
      imagen: heroe.images.md,
      opciones: ['Marvel Comics', 'DC Comics'],
      respuestaCorrecta: heroe.biography.publisher
    };
  }

  seleccionarRespuesta(opcion: string) {
    if (this.respuestaSeleccionada) return;
    this.respuestaSeleccionada = opcion;

    if (opcion === this.preguntas[this.preguntaActual].respuestaCorrecta) {
      this.aciertos++;
      this.puntaje += 100;
    }
  }

  siguientePregunta() {
    this.respuestaSeleccionada = '';
    if (this.preguntaActual < this.totalPreguntas - 1) {
      this.preguntaActual++;
    } else {
      this.estado = 'finalizado';
      this.guardar();
    }
  }

  async guardar() {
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
    this.vista = 'lobby';
  }
}