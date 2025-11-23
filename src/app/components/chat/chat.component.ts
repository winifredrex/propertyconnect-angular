import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Chat</h2>
    <p>Real-time chat UI will appear here.</p>
  `,
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent {}
