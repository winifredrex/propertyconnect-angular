import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PropertyService } from '../../services/property.service';
import { MessageService } from '../../services/message.service';

interface Property {
id: number;
title: string;
location: string;
price: number;
image?: string;
}

interface Transaction {
propertyTitle: string;
landlordName: string;
amount: number;
date: string;
status: string;
}

interface Message {
from: string;
text: string;
date: string;
}

@Component({
selector: 'app-tenant-dashboard',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './tenant-dashboard.component.html',
styleUrls: ['./tenant-dashboard.component.scss']
})
export class TenantDashboardComponent implements OnInit {

tabs = [
{ key: 'properties', label: 'My Properties' },
{ key: 'transactions', label: 'Transactions' },
{ key: 'messages', label: 'Messages' }
];

activeTab = 'properties';
showChat = false;
newMessage = '';

user: any = null; // Initialize as null
savedProperties: Property[] = [];
transactions: Transaction[] = [];
chatMessages: Message[] = [];

constructor(
private router: Router,
private authService: AuthService,
private propertyService: PropertyService,
private messageService: MessageService
) {}

ngOnInit() {
// Subscribe to user$ to get updates automatically
this.authService.user$.subscribe(profile => {
this.user = profile;


  if (!this.user) {  
    this.router.navigate(['/login']);  
  } else {  
    // Load saved properties once user is available  
    this.savedProperties = this.propertyService.getSavedProperties(this.user.id.toString()) || [];  

    // Optionally load transactions and messages  
    // this.transactions = this.propertyService.getTransactions(this.user.id.toString());  
    // this.chatMessages = this.messageService.getMessages(this.user.id.toString());  
  }  
});  


}

toggleChat() {
this.showChat = !this.showChat;
}

sendMessage() {
if (this.newMessage.trim()) {
this.chatMessages.push({ from: 'me', text: this.newMessage, date: new Date().toISOString() });
this.newMessage = '';


  // Example backend call:  
  // this.messageService.sendTenantMessage(this.user.id, this.newMessage);  
}  


}

getActiveTabLabel() {
return this.tabs.find(t => t.key === this.activeTab)?.label || '';
}

logout() {
this.authService.logout();
}

goToHome() {
this.router.navigate(['/home']);
}
}
