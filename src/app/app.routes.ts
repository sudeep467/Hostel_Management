import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { NewApplicationComponent } from './components/new-application/new-application.component';
import { ExitHostelComponent } from './components/exit-hostel/exit-hostel.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'new-application', component: NewApplicationComponent },
  { path: 'exit-hostel', component: ExitHostelComponent },
  { path: '**', redirectTo: '' }
];