// Queria usar la API con todos sus superheores para que el preguntados sea mas divertido, asi que cree este servicio para traerlos MAS RAPIDO 
// Previamente cuando use solo el fetch directo en el componente, cada vez que se iniciaba el juego tenia que esperar a que se descargaran los heroes
// , ahora con esto se descargan una sola vez al iniciar la app y quedan guardados para toda la sesion,
//  haciendo que el juego inicie instantaneamente cuando cargado en el componente estuvo literalmente (se puede ver en un commit anterior) 35 segundos

import { Injectable } from '@angular/core';

export interface Heroe {
  id: number;
  name: string;
  biography: { publisher: string };
  images: { md: string };
}

@Injectable({ providedIn: 'root' })
export class HeroService {
  private heroes: Heroe[] = [];
  private promise: Promise<Heroe[]> | null = null;

  getHeroes(): Promise<Heroe[]> {
    if (this.heroes.length > 0) return Promise.resolve(this.heroes);
    if (this.promise) return this.promise;

    this.promise = fetch('https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json')
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data: Heroe[]) => {
        // Filtramos los que no tienen publisher ni imagen
        this.heroes = data.filter(h => h.biography.publisher && h.images.md);
        return this.heroes;
      });

    return this.promise;
  }

  precargar(): void {
    this.getHeroes();
  }
}