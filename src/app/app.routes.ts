import { Routes } from '@angular/router';
import { authRoutes } from './auth/auth.routes';
import { Home } from './pages/home/home';
import { AboutMe } from './pages/about-me/about-me';
import { ErrorPage } from './pages/error/error';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'registro', component: Register },
  { path: 'quien-soy', component: AboutMe },
  { path: 'auth', children: authRoutes },
  { path: '**', component: ErrorPage },
];