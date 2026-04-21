import { Component } from '@angular/core';
import { ReactiveFormsModule, Validators, FormArray, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  formulario = new FormGroup({
    email: new FormControl('',[Validators.required]),
    password: new FormControl('',[Validators.required])
  });

  mostrar() {
    console.log(this.formulario.value);
  }
}