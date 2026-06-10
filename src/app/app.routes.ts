import { Routes } from '@angular/router';
import { agence } from './agence/agence';
import { Login } from './login/login';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    {path: '', redirectTo:'agences' , pathMatch: 'full'},
    {path: 'agences',
    loadComponent: () =>
      import('./agence/agence').then((m) => m.agence)
},

  { path: '**', redirectTo: 'agences' },

];


export class AppRoutingModule{}
