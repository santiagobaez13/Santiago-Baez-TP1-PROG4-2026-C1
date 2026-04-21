import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core'; // 👈 "inject" mal escrito

@Injectable({
  providedIn: 'root',
})
export class Github {
  usuario = 'santiagobaez13';
  http = inject(HttpClient);
  apiGithub = 'https://api.github.com/users/';
  usuarioGithub = signal<any>(null); 

  obtenerUsuarioGithub() { // 👈 estaba fuera de la clase
    const peticion = this.http.get<any>(this.apiGithub + this.usuario); // 👈 "apiHithub" mal escrito
    const suscripcion = peticion.subscribe((data) => {
      if (data) {
        this.usuarioGithub.set(data);
      }
      suscripcion.unsubscribe();
    });
  }
}