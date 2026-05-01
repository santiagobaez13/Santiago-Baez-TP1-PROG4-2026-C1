import { Routes } from '@angular/router';
import { authRoutes } from './auth/auth.routes';
import { Home } from './pages/home/home';
import { AboutMe } from './pages/about-me/about-me';
import { ErrorPage } from './pages/error/error';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { authGuard } from './auth/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'registro', component: Register },
  { path: 'quien-soy', component: AboutMe },
  { path: 'auth', children: authRoutes },
 { 
  path: 'games/ahorcado', 
  loadComponent: () => import('./pages/games/ahorcado/ahorcado').then(c => c.Ahorcado),
  canActivate: [authGuard] 
},
{ 
  path: 'games/mayor-o-menor', 
  loadComponent: () => import('./pages/games/mayor-o-menor/mayor-o-menor').then(c => c.MayorOMenor),
  canActivate: [authGuard] 
},
{ 
  path: 'games/preguntados', 
  loadComponent: () => import('./pages/games/preguntados/preguntados').then(c => c.Preguntados),
  canActivate: [authGuard] 
},
{ 
  path: 'games/brainrot-tycoon', 
  loadComponent: () => import('./pages/games/brainrot-tycoon/brainrot-tycoon').then(c => c.BrainrotTycoon),
  canActivate: [authGuard] 
},
];  