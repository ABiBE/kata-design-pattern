import { Routes } from '@angular/router';
import { RequestFormComponent } from './components/request-form-component/request-form-component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'wearer' },
  { path: 'wearer', component: RequestFormComponent, data: { formType: 'wearer' } },
  { path: 'order', component: RequestFormComponent, data: { formType: 'order' } },
  { path: 'delivery', component: RequestFormComponent, data: { formType: 'delivery' } },
  { path: '**', redirectTo: 'wearer' },
];
