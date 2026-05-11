import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { ILogin } from '../../auth/auth.interfaces';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  authService = inject(AuthService);
  errorMensaje = signal<string | null>(null);

usuariosRapidos = [
  { email: 'test@gmail.com', password: '123456', nombre: 'Admin' },
  { email: 'agustin@gmail.com', password: '123456', nombre: 'Agustin' },
  { email: 'natalia@gmail.com', password: '123456', nombre: 'Natalia' },
  { email: 'ramiro@gmail.com', password: '123456', nombre: 'Ramiro' },
];
  formulario = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

async accion() {
  if (!this.formulario.valid) return;
  this.errorMensaje.set(null);
  const error = await this.authService.loguear(this.formulario.value as ILogin);
  if (error) {
    if (error.includes('Invalid login credentials')) {
      this.errorMensaje.set('Email o contraseña incorrectos');
    } else {
      this.errorMensaje.set(error);
    }
  }
}
loginRapido(usuario: { email: string; password: string; nombre?: string }) {
  this.authService.loguear(usuario);
}
}