import { Injectable } from '@angular/core';

export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
  image: string;
  landlordId: number;
}

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private properties: Property[] = [];

  constructor() {
    const stored = localStorage.getItem('properties');
    if (stored) {
      this.properties = JSON.parse(stored);
    }
  }

  getAllProperties(): Property[] {
    return this.properties;
  }

  getPropertyById(id: number): Property | undefined {
    return this.properties.find((p) => p.id === id);
  }

  addProperty(property: Property) {
    property.id = Date.now(); // simple unique id
    this.properties.push(property);
    localStorage.setItem('properties', JSON.stringify(this.properties));
  }
    // ✅ Add this method:
getByLandlordId(landlordId: number) {
  const allProperties = this.getAllProperties();
  return allProperties.filter(p => p.landlordId === landlordId);
}

  clearAll() {
    this.properties = [];
    localStorage.removeItem('properties');
  }
}
