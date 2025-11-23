import { Injectable } from '@angular/core';
import { Property } from '../models/property.model';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private properties: Property[] = [];
    private propertiesKey = 'properties';
  private savedPropertiesKey = 'savedProperties';

constructor() {
    const stored = localStorage.getItem(this.propertiesKey); // Use the key
    if (stored) {
      try {
        // ✅ FIX: Use try...catch for robust JSON parsing
        this.properties = JSON.parse(stored);
      } catch (error) {
        console.error('Error loading properties from Local Storage (Data likely too large):', error);
        // Fallback to an empty array if loading fails
        this.properties = []; 
        // Optionally, clear the corrupt entry to prevent repeated errors
        // localStorage.removeItem(this.propertiesKey);
      }
    }
  }

  getAll(): Property[] {
    return this.properties;
  }

addProperty(property: Property) {
  property.id = Date.now(); // number ID
  this.properties.push(property);
  localStorage.setItem('properties', JSON.stringify(this.properties));
}

  getById(id: number): Property | undefined {
    return this.properties.find(p => p.id === id);
  }

  getByLandlordId(landlordId: number) {
  const allProperties = this.getAll();
  return allProperties.filter((p) => p.landlordId === landlordId);
}
  saveProperty(userId: string, propertyId: number) {
    const saved = JSON.parse(localStorage.getItem(this.savedPropertiesKey) || '[]');
    if (!saved.some((s: any) => s.userId === userId && s.propertyId === propertyId)) {
      saved.push({ userId, propertyId });
      localStorage.setItem(this.savedPropertiesKey, JSON.stringify(saved));
    }
  }

  getSavedProperties(userId: string) {
    const saved = JSON.parse(localStorage.getItem(this.savedPropertiesKey) || '[]');
    const allProperties = this.getAllProperties();
    return saved
      .filter((s: any) => s.userId === userId)
      .map((s: any) => allProperties.find((p: any) => p.id === s.propertyId));
  }
    getAllProperties() {
    return JSON.parse(localStorage.getItem(this.propertiesKey) || '[]');
  }

}
