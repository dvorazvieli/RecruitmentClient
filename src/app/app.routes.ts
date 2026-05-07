import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { CandidateList } from './components/candidate-list/candidate-list';
import { CandidateForm } from './components/candidate-form/candidate-form';
import { CandidateDetails } from './components/candidate-details/candidate-details';
import { PublicSubmission } from './components/public-submission/public-submission';


export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'candidates', component: CandidateList },
  { path: 'add-candidate', component: CandidateForm },
  { path: 'candidate-edit/:id', component: CandidateForm }, 
  { path: 'candidate-details/:id', component: CandidateDetails },
  { path: 'submit-assignment/:assignmentId', component: PublicSubmission }
];