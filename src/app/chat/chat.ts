import { Component, inject, OnInit, OnDestroy, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Supabase } from '../services/supabase/supabase';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-chat',
  imports: [FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat implements OnInit, OnDestroy {
  supabaseService = inject(Supabase);
  authService = inject(AuthService);
  mensajes: WritableSignal<IMensaje[]> = signal([]);
  contenido: string = '';

  get usuario(): string {
    return this.authService.usuarioActual()?.user_metadata?.['nombre'] ?? 'Anónimo';
  }

  scrollAlFondo() {
  const container = document.getElementById('c-mensajes');
  if (container) container.scrollTop = container.scrollHeight;
}

  enviar() {
    if (!this.contenido.trim()) return;
    this.supabaseService.enviarMensaje(this.usuario, this.contenido);
    this.contenido = '';
  }

  async ngOnInit(): Promise<void> {
    const data = (await this.supabaseService.traerMensajesYaExistentes()) as IMensaje[];
    this.mensajes.set(data);
    setTimeout(() => this.scrollAlFondo(), 100);


    this.supabaseService.canal
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'mensajes' },
        (data) => {
          this.mensajes.update((valorAnterior) => [...valorAnterior, data.new as IMensaje]);
          setTimeout(() => this.scrollAlFondo(), 100);

        }
      ).subscribe();
  }

  ngOnDestroy() {
    this.supabaseService.canal.unsubscribe();
  }

  esMio(usuario: string): boolean {
    return usuario === this.usuario;
  }
}

interface IMensaje {
  usuario: string;
  contenido: string;
  id: number;
  creado_en: Date;
}