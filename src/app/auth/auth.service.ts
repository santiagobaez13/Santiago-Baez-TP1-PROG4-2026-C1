import { inject, Injectable, OnInit, signal, WritableSignal } from '@angular/core';
import {
  AuthResponse,
  createClient,
  SupabaseClient,
  User,
  UserResponse,
} from '@supabase/supabase-js';
import { ILogin, IRegistro } from './auth.interfaces';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  supabaseUrl = 'https://chfijckipzdnitbbxdww.supabase.co';

  publishableKey = 'sb_publishable_R_ZiIfLaNvlh78N5uG2ozA_BI_e0ENR';

  supabase: SupabaseClient<any, 'public', 'public', any, any>;

  usuarioActual = signal<User | null>(null);
  router = inject(Router);


constructor() {
  this.supabase = createClient(this.supabaseUrl, this.publishableKey);

  this.supabase.auth.onAuthStateChange((event, session) => {
    const user = session?.user;
    this.usuarioActual.set(user ?? null);
  });
}
async registrar(datos: IRegistro): Promise<string | null> {
  const response: AuthResponse = await this.supabase?.auth.signUp({
    email: datos.email,
    password: datos.password,
    options: {
      data: {
        nombre: datos.nombre,
        apellido: datos.apellido,
        edad: datos.edad,
      },
    },
  });

  if (response.error) {
    return response.error.message;
  } else {
    this.usuarioActual.set(response.data.user);
    this.router.navigateByUrl('/home');
    return null;
  }
}
async loguear({ email, password }: ILogin): Promise<string | null> {
  const response: AuthResponse = await this.supabase?.auth.signInWithPassword({
    email: email,
    password: password,
  });

  if (response.error) {
    return response.error.message;
  } else {
    this.usuarioActual.set(response.data.user);
    this.router.navigateByUrl('/home');
    return null;
  }
}

 async cerrarSesion() {
  await this.supabase.auth.signOut();
  this.usuarioActual.set(null);
  this.router.navigateByUrl('/auth/login');
}
}