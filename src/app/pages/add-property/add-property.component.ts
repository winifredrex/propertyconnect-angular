import { Component, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PropertyService } from '../../services/property.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-property',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-property.component.html',
  styleUrls: ['./add-property.component.scss']
})
export class AddPropertyComponent {
  @ViewChild('propertyForm') propertyForm!: NgForm;

  property: any = {
    title: '',
    description: '',
    price: 0,
    location: '',
    images: [],
    idDoc: '',
    propertyDoc: '',
    ownerName: '',
    idType: ''
  };

  previewImages: string[] = [];

  constructor(private propertyService: PropertyService, private authService: AuthService,   private router: Router) {}

  // Handle landlord ID upload
  onIdUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.property.idDoc = file.name;
    }
  }

  // Handle property document upload
  onPropertyDocUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.property.propertyDoc = file.name;
    }
  }

  // Handle multiple property images upload
onImageUpload(event: any) {
  const file = event.target.files[0]; // pick only the first file
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const imageBase64 = reader.result as string;
    this.previewImages = [imageBase64];    // preview
    this.property.images = [imageBase64];   // store in localStorage
  };
  reader.readAsDataURL(file);
}


addProperty() {
    const user = this.authService.getUser();
    if (!user) {
      alert('Please log in before uploading.');
      return;
    }

    const newProperty = {
      ...this.property,
      id: Date.now(),
      landlordId: user.id,
      verified: false
    };

    // 1. Save data
    this.propertyService.addProperty(newProperty);
    
    // 2. Reset the form fields
    if (this.propertyForm) {
      this.propertyForm.resetForm();
    }
    this.previewImages = [];

    // 3. ✅ FIX: Display the alert before navigating
    alert('✅ Property submitted for verification!');
    
    // 4. Navigate (this waits until the user clicks OK on the alert)
    this.router.navigate(['/landlord-dashboard']);
  }

}
