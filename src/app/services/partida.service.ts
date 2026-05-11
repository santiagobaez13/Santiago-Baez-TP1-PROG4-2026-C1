import { inject, Injectable } from '@angular/core';
import { AuthService } from '../auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class PartidasService {

  authS = inject(AuthService);

  async guardarPartida(
    juego: string,
    resultado: string,
    puntaje: number,
    duracion: number,
    detalles: object
  ) {
    const usuario = this.authS.usuarioActual();

    const { error } = await this.authS.supabase
      .from('partidas')
      .insert({
        usuario_id: usuario?.id,
        usuario_nombre: usuario?.user_metadata?.['nombre'],
        juego,
        resultado,
        puntaje,
        duracion,
        detalles
      });

    if (error) {
      console.error('Error al guardar partida:', error.message);
    }
  }

  async obtenerRanking(juego: string, limite: number = 10) {
  const { data, error } = await this.authS.supabase
    .from('partidas')
    .select('usuario_nombre, puntaje, created_at')
    .eq('juego', juego)
    .order('puntaje', { ascending: false })
    .limit(limite);

  if (error) {
    console.error('Error al obtener ranking:', error.message);
    return [];
  }

  return data ?? [];
}
}
