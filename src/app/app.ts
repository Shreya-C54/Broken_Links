import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ChatbotComponent } from './components/chatbot.component/chatbot.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, ChatbotComponent, MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary">
      <span class="title">Broken Link Manager</span>
      <span class="spacer"></span>
      <button mat-button routerLink="/links">View Links</button>
      <button mat-button routerLink="/add-link">Add Link</button>
    </mat-toolbar>

    <div class="content">
      <router-outlet></router-outlet>
    </div>

    <app-chatbot></app-chatbot>
  `,
  styles: [`
    .title {
      font-size: 24px;
      font-weight: bold;
    }
    .spacer {
      flex: 1 1 auto;
    }
    .content {
      padding: 16px;
    }
  `]
})
export class AppComponent {}
