import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { IRegistro } from '../../auth/auth.interfaces';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  authService = inject(AuthService);
  errorMensaje = signal<string | null>(null);

  formulario = new FormGroup({
    nombre: new FormControl('', Validators.required),
    apellido: new FormControl('', Validators.required),
    edad: new FormControl<number | null>(null, [Validators.required, Validators.min(1), Validators.max(120)]),
    email: new FormControl('', [Validators.email, Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

async accion() {
  if (this.formulario.invalid) return;
  this.errorMensaje.set(null);
  const error = await this.authService.registrar(this.formulario.value as IRegistro);
  if (error) {
    if (error.includes('already registered')) {
      this.errorMensaje.set('Este email ya está registrado');
    } else {
      this.errorMensaje.set(error);
    }
  }
}
}