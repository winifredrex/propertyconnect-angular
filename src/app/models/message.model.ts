// src/app/models/message.model.ts (or wherever your Message interface is)

export interface Message {
  id: number;
  // Previously: tenantEmail, but we are now using tenantName
  tenantName: string;         // ✅ Add this property for the tenant's full name
  landlordId: number;         // Landlord ID (number type for consistency)
  propertyTitle: string;      // ✅ Add this property to identify the house
  content: string;
  timestamp: Date;
}