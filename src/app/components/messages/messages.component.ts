// messages.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './messages.component.html',
})
export class MessagesComponent implements OnInit {
  messages = [
    { sender: 'John Doe', content: 'Is your apartment still available?', date: '2025-11-03' },
    { sender: 'Mary Okafor', content: 'Can I schedule a viewing?', date: '2025-11-04' },
  ];

  ngOnInit() {}
}
