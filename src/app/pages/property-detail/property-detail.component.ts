import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PropertyService } from '../../services/property.service';
import { AuthService } from '../../services/auth.service';
import { MessageService } from '../../services/message.service';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from '../../app.routes';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-property-detail',
  templateUrl: './property-detail.component.html',
  standalone: true,
   imports: [
    CommonModule,
    AppRoutingModule,
    FormsModule, // ✅ Add this line
  ]
})
export class PropertyDetailComponent implements OnInit {
  property: any;
  messageText = '';

  constructor(
    private route: ActivatedRoute,
    private propertyService: PropertyService,
    private authService: AuthService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.property = this.propertyService.getById(id);
  }

sendMessage() {
    const tenantProfile = this.authService.getUserProfile();

    if (!tenantProfile) {
      alert('Please log in first.');
      return;
    }

    if (tenantProfile.role !== 'tenant') {
      alert('Only tenants can send messages.');
      return;
    }
    
    // Check if landlordId is available on the property
    if (!this.property || !this.property.landlordId) {
        alert('Cannot find the landlord for this property.');
        return;
    }

    this.messageService.sendMessage({
      id: 0,
      // TypeScript is now guaranteed that tenantProfile is NOT null here
      tenantName: `${tenantProfile.firstName} ${tenantProfile.lastName}`, 
      landlordId: this.property.landlordId,
      propertyTitle: this.property.title,
      content: this.messageText,
      timestamp: new Date()
    });

    alert('Message sent to landlord!');
    this.messageText = '';
  }
}

