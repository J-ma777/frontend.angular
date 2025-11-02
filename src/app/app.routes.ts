import { Routes } from '@angular/router';
import { Horario } from './horario/horario';

export const routes: Routes = [
  {
    path: 'horario',
    component: Horario
  },
  {
    path: '',
    redirectTo: '/horario',
    pathMatch: 'full'
  }
];
