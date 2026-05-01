import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthService } from './auth/auth.service';
import { Chat } from './chat/chat';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Chat],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('SantiagoBaezl-TP1-PROG4-2026-C1');
  authS = inject(AuthService);
  chatAbierto = signal(false);
toggleChat() { 
  console.log('toggle', this.chatAbierto());
  this.chatAbierto.update(v => !v); 
}}