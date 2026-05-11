import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './auth/auth.service';
import { Chat } from './chat/chat';
import { HeroService } from './services/hero.service'; // ← agregá el import

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Chat],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('SantiagoBaezl-TP1-PROG4-2026-C1');
  authS = inject(AuthService);
  heroService = inject(HeroService); 
  chatAbierto = signal(false);
  dropdownAbierto = signal(false);

  constructor() {
    this.heroService.cargarHeroes();

  }

  toggleChat() { 
    this.chatAbierto.update(v => !v); 
  }

  toggleDropdown() {
    this.dropdownAbierto.update(v => !v);
  }
}