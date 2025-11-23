// src/app/models/user.model.ts

/**
 * Interface that mirrors the C# User model for correct JSON serialization.
 * Using PascalCase (Id, First_Name) to match the backend contract.
 */
export interface User {
  // Matches C# 'int Id'. We send 0 as the DB auto-generates the final ID.
  Id: number; 

  // Matches C# '[Required] string? First_Name'
  First_Name: string; 

  // Matches C# '[Required] string? Last_Name'
  Last_Name: string; 

  // Matches C# '[Required] string? Email'
  Email: string;

  // Matches C# '[Required] string? Password'
  Password: string;

  // Matches C# 'DateTime? Created_At'. Optional for the client to send.
  Created_At?: Date; 
}