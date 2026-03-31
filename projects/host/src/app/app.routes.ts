import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => loadRemoteModule('home', './HomeComponent').then(m => m.App)
  },
  {
    path: 'auth',
    loadComponent: () => loadRemoteModule('auth', './AuthComponent').then(m => m.App)
  }
];
