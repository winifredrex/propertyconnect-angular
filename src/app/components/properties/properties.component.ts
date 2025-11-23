// properties.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PropertyService } from '../../services/property.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-properties',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './properties.component.html',
})
export class PropertiesComponent implements OnInit {
  properties: any[] = [];

  constructor(private propertyService: PropertyService, private authService: AuthService) {}

  ngOnInit() {
    const user = this.authService.getUser();
    if (user) {
    this.properties = this.propertyService.getByLandlordId(Number(user.id));
    }
  }
}
