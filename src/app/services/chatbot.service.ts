import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment'; // 👈 import environment

export interface ChatbotRequestDto {
  question: string;
}

export interface ChatbotResponseDto {
  reply: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private apiUrl = `${environment.apiBaseUrl}/api/chatbot`;

  constructor(private http: HttpClient) {}

  askQuestion(request: ChatbotRequestDto): Observable<ChatbotResponseDto> {
    return this.http.post<ChatbotResponseDto>(this.apiUrl, request);
  }
}
