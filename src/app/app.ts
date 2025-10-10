import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ChatbotComponent } from './components/chatbot.component/chatbot.component';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    ChatbotComponent,
    MatButtonModule
  ],
  template: `
    <div class="header-container">
      <h1 class="title">Broken Link Manager</h1>
      <div class="button-group">
        <button mat-raised-button color="accent" routerLink="/add-link">Add Link</button>
        <button mat-raised-button color="primary" routerLink="/links">View Links</button>
        <button mat-raised-button color="warn" routerLink="/upload-document">Upload Document</button>
        <button mat-raised-button color="accent" routerLink="/view-documents">View Documents</button>
      </div>
    </div>

    <!-- Router outlet for navigation -->
    <div class="content">
      <router-outlet></router-outlet>
    </div>

    <!-- Chatbot -->
    <app-chatbot></app-chatbot>
  `,
  styles: [`
    .header-container {
      text-align: center;
      margin-top: 40px;
    }

    .title {
      font-size: 32px;
      font-weight: bold;
      margin-bottom: 20px;
      color: #2c3e50;
    }

    .button-group {
      display: flex;
      justify-content: center;
      gap: 16px;
      flex-wrap: wrap;
    }

    button {
      padding: 10px 22px;
      font-size: 15px;
    }

    .content {
      margin-top: 40px;
      padding: 16px;
    }
  `]
})
export class AppComponent {}
