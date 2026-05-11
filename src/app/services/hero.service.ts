import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

export interface Heroe {
  id: number;
  name: string;
  biography: { publisher: string };
  images: { md: string };
}

@Injectable({ providedIn: 'root' })
export class HeroService {
  private http = inject(HttpClient);
  private readonly URL = 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json';

  // Queria usar la API con todos sus superheores para que el preguntados sea mas divertido, asi que cree este servicio para traerlos MAS RAPIDO
  // Previamente cuando use solo el fetch directo en el componente, cada vez que se iniciaba el juego tenia que esperar a que se descargaran los heroes
  // ahora con esto se descargan una sola vez al iniciar la app y quedan guardados para toda la sesion,
  // haciendo que el juego inicie instantaneamente
  heroes = signal<Heroe[]>([]);
  private cargado = signal<boolean>(false);

  cargarHeroes(): void {
    if (this.cargado()) return; // Si ya se cargo, no vuelve a llamar la API

    this.http.get<Heroe[]>(this.URL).pipe(
      map(data => data.filter(h =>
        h.images.md &&
        (h.biography.publisher === 'Marvel Comics' || h.biography.publisher === 'DC Comics')
      ))
    ).subscribe(data => {
      this.heroes.set(data);
      this.cargado.set(true);
    });
  }
}