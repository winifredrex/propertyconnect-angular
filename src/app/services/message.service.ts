import { Injectable } from '@angular/core';
import { Message } from '../models/message.model';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private messages: Message[] = [];

  constructor() {
    const stored = localStorage.getItem('messages');
    if (stored) this.messages = JSON.parse(stored);
  }

  sendMessage(message: Message) {
    message.id = Date.now();
    this.messages.push(message);
    localStorage.setItem('messages', JSON.stringify(this.messages));
  }

// src/app/services/message.service.ts
// ...

  // Retrieves messages where the landlordId matches the logged-in landlord
  getMessagesForLandlord(landlordId: number) { 
    // FIX: Convert the stored m.landlordId to a Number before comparison
    return this.messages.filter(m => Number(m.landlordId) === landlordId);
  }
}
