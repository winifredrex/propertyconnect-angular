import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; // <-- needed for ngModel
import { PropertyService } from '../../services/property.service';
import { AuthService } from '../../services/auth.service';  
import { MessageService } from '../../services/message.service'; // 👈 Import MessageService

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']   
})
export class HomeComponent implements OnInit {
  properties: any[] = [];
  filteredProperties: any[] = [];
  carouselIntervals: { [key: number]: any } = {};

  searchLocation: string = '';
  searchType: string = '';
  searchPrice: string = '';

  constructor(
    private propertyService: PropertyService,
    public authService: AuthService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.properties = this.propertyService.getAll();
    this.filteredProperties = [...this.properties]; // show all initially
  }

  viewProperty(propertyId: number) {
    if (!this.authService.isLoggedIn()) {
      alert('Please sign in to view property details.');
      this.router.navigate(['/login']);
    } else {
      this.router.navigate(['/property', propertyId]);
    }
  }

  startCarousel(propertyId: number, images: string[]) {
    let index = 0;
    const imgElements = document.querySelectorAll<HTMLImageElement>('.property')[propertyId].getElementsByTagName('img');

    this.carouselIntervals[propertyId] = setInterval(() => {
      index = (index + 1) % images.length;
      imgElements[0].src = images[index];
    }, 2000);
  }

  stopCarousel(propertyId: number) {
    clearInterval(this.carouselIntervals[propertyId]);
  }

  // --- Search Functionality ---
  filterProperties() {
    this.filteredProperties = this.properties.filter(prop => {
      const matchesLocation = prop.location.toLowerCase().includes(this.searchLocation.toLowerCase());
      const matchesType = prop.type ? prop.type.toLowerCase().includes(this.searchType.toLowerCase()) : true;
      const matchesPrice = this.searchPrice ? prop.price <= parseFloat(this.searchPrice) : true;
      return matchesLocation && matchesType && matchesPrice;
    });
  }

  contactLandlord(property: any) {
    const tenantProfile = this.authService.getUser();

    if (!tenantProfile) {
      alert('Please sign in to message a landlord.');
      this.router.navigate(['/login']);
      return;
    }

    if (tenantProfile.role === 'landlord') {
      alert('Landlords cannot send messages through this tenant contact portal.');
      return;
    }

    const messageContent = prompt(`Send a quick message to ${property.ownerName || 'the landlord'} about the property: ${property.title}`);

    if (messageContent) {
      this.messageService.sendMessage({
        id: 0,
        tenantName: `${tenantProfile.firstName} ${tenantProfile.lastName}`, 
        landlordId: property.landlordId,
        propertyTitle: property.title,
        content: messageContent,
        timestamp: new Date()
      });

      alert(`✅ Message sent to ${property.ownerName || 'landlord'}!`);
      
      // Optional: Redirect the tenant to their message/dashboard page after sending
      this.router.navigate(['/tenant-dashboard'], { queryParams: { tab: 'messages' } });

    } else if (messageContent === '') {
      alert('Message cannot be empty.');
    }
  }
}
