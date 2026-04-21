import { Component } from '@angular/core';
import { ReactiveFormsModule, Validators, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  formulario = new FormGroup({
    nombre: new FormControl('',[Validators.minLength(3), Validators.maxLength(15), Validators.required]),
    apellido: new FormControl('', [Validators.required]),
    email: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required])
  });
   mostrar() {
    if (!this.formulario.valid) {
      console.log('NO VALIDO');
      console.log(this.formulario.errors);
      console.log(this.formulario.getError('maxlength'));
      console.log(this.formulario.hasError('maxlength'));
      console.log(this.formulario.get('nombre'));

      console.log(this.formulario.get('nombre')?.touched);

      this.formulario.patchValue({ nombre: 'ASdasaddad' });
    } else {
      console.log(this.formulario.value);
    }
  }
}