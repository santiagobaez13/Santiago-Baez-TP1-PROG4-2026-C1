import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Home } from './pages/home/home';
import { AboutMe } from './pages/about-me/about-me';
import { ErrorPage } from './pages/error/error';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'registro', component: Register },
  { path: 'quien-soy', component: AboutMe },
{ path: '**', component: ErrorPage },

];