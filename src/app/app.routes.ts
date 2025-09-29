import { Routes } from '@angular/router';
import { AddLinkComponent } from './components/add-link.component/add-link.component';
import { LinkListComponent } from './components/link-list.component/link-list.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'add-link', pathMatch: 'full' },
  { path: 'add-link', component: AddLinkComponent },
  { path: 'links', component: LinkListComponent }
];
