import { Routes } from '@angular/router';
import { AddLinkComponent } from './components/add-link.component/add-link.component';
import { LinkListComponent } from './components/link-list.component/link-list.component';
import { UploadDocumentComponent } from './components/upload-document.component/upload-document.component';
import { ViewDocumentsComponent } from './components/view-documents.component/view-documents.component';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'add-link', pathMatch: 'full' },
  { path: 'add-link', component: AddLinkComponent },
  { path: 'links', component: LinkListComponent },
  { path: 'upload-document', component: UploadDocumentComponent },   // ✅ new
  { path: 'view-documents', component: ViewDocumentsComponent }     // ✅ new
];
