import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService } from '../../services/chatbot.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss']
})
export class ChatbotComponent {
  isOpen = false;
  inputText = '';
  messages: { from: 'user' | 'bot'; text: string }[] = [];

  constructor(private chatbotService: ChatbotService) {
    // Default prompt when chatbot opens
    this.messages.push({ from: 'bot', text: 'Hello! I am your Broken Link Assistant. How can I help you today?' });
  }

  toggle() {
    this.isOpen = !this.isOpen;

    // Optional: show default prompt every time opened
    if (this.isOpen && this.messages.length === 0) {
      this.messages.push({ from: 'bot', text: 'Hello! I am your Broken Link Assistant. How can I help you today?' });
    }
  }

  sendMessage() {
    if (!this.inputText.trim()) return;

    // Add user message
    this.messages.push({ from: 'user', text: this.inputText });

    // Call backend
    this.chatbotService.askQuestion({ question: this.inputText }).subscribe(res => {
      this.messages.push({ from: 'bot', text: res.reply });
    });

    this.inputText = '';
  }
}
