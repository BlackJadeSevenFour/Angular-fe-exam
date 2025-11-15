import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { IT082Component } from './components/it-08-2.component';

export const routes: Routes = [
  { path: '', component: AppComponent },
  { path: 'it-08-2', component: IT082Component },
  { path: '**', redirectTo: '' }
];
