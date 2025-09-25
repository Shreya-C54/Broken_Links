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

  constructor(private chatbotService: ChatbotService) {}

  toggle() {
    this.isOpen = !this.isOpen;
  }

  sendMessage() {
    if (!this.inputText.trim()) return;

    // Add user message
    this.messages.push({ from: 'user', text: this.inputText });

    // Send correct property name
    this.chatbotService.askQuestion({ question: this.inputText }).subscribe(res => {
      this.messages.push({ from: 'bot', text: res.reply });
    });

    this.inputText = '';
  }
}
