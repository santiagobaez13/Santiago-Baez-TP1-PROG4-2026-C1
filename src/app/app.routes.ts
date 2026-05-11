import { Routes } from '@angular/router';
import { authRoutes } from './auth/auth.routes';
import { Home } from './pages/home/home';
import { AboutMe } from './pages/about-me/about-me';
import { ErrorPage } from './pages/error/error';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { authGuard } from './auth/guards/auth-guard';
import { guestGuard } from './auth/guards/guest-guard';
import { Ranking } from './pages/ranking/ranking';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Siempre se puede entrar
  { path: 'home', component: Home },
  { path: 'quien-soy', component: AboutMe },

  // Solo si NO estás logueado
  { path: 'login',    component: Login,    canActivate: [guestGuard] },
  { path: 'registro', component: Register, canActivate: [guestGuard] },
  { path: 'ranking', component: Ranking },


  // Solo si estas logueado
  {
    path: 'games',
    canActivate: [authGuard],
    children: [
      { path: 'ahorcado',        loadComponent: () => import('./pages/games/ahorcado/ahorcado').then(c => c.Ahorcado) },
      { path: 'mayor-o-menor',   loadComponent: () => import('./pages/games/mayor-o-menor/mayor-o-menor').then(c => c.MayorOMenor) },
      { path: 'preguntados',     loadComponent: () => import('./pages/games/preguntados/preguntados').then(c => c.Preguntados) },
      { path: 'brainrot-shop', loadComponent: () => import('./pages/games/brainrot-shop/brainrot-shop').then(c => c.BrainrotShop) },
    ]
  },

  // Cualquier ruta que no existe
  { path: '**', component: ErrorPage },
];