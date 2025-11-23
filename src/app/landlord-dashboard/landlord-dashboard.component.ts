import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PropertyService } from '../services/property.service';
import { AuthService } from '../services/auth.service';
import { RouterModule } from '@angular/router';
import { PropertiesComponent } from '../components/properties/properties.component';
import { TransactionsComponent } from '../components/transactions/transactions.component';
import { MessagesComponent } from '../components/messages/messages.component';
import { AddPropertyComponent } from '../pages/add-property/add-property.component';
import { Router } from '@angular/router';


@Component({
  selector: 'app-landlord-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, PropertiesComponent, TransactionsComponent, MessagesComponent,AddPropertyComponent],
  templateUrl: './landlord-dashboard.component.html',
  styleUrls: ['./landlord-dashboard.component.scss']
})
export class LandlordDashboardComponent implements OnInit {
  user: any;
  
  
  activeTab: string = 'properties';
  showChat: boolean = false;
  newMessage: string = '';
  chatMessages: { text: string; from: 'me' | 'other' }[] = [
    { text: 'Hi there!', from: 'other' },
    { text: 'Hello! How can I help you?', from: 'me' }
  ];

  tabs = [
    { key: 'addProperty', label: 'Add Property' }, // ← new tab
    { key: 'properties', label: 'My Properties' },
    { key: 'transactions', label: 'Transactions' },
    { key: 'messages', label: 'Messages' },

  ];

  constructor(private authService: AuthService, private propertyService: PropertyService, private router: Router) {}

  ngOnInit() {
    this.user = this.authService.getUser();
    if (!this.user) alert('Please log in to view your dashboard.');
  }

  goToHome() {
  this.router.navigate(['/home']); // make sure /home route exists
}


  getActiveTabLabel() {
    return this.tabs.find(t => t.key === this.activeTab)?.label || '';
  }

  toggleChat() {
    this.showChat = !this.showChat;
  }

  sendMessage() {
    if (!this.newMessage.trim()) return;
    this.chatMessages.push({ text: this.newMessage, from: 'me' });
    this.newMessage = '';
    // Simulate a reply
    setTimeout(() => this.chatMessages.push({ text: 'Got it 👍', from: 'other' }), 1000);
  }

  logout() {
    this.authService.logout();
  }
}
