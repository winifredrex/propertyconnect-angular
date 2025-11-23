export interface UserProfile {
  id: number ;

  // BASIC INFO
  firstName: string;
  lastName: string;
  email: string;

  // CONTACT
  phone?: string;

  // PROFILE DETAILS
  bio?: string;
  role: '' | 'tenant' | 'landlord';


  // ADDRESS FIELDS
  address?: string;
  city?: string;
  state?: string;

  // PROFILE IMAGE (base64 string or URL)
 profileImageUrl?: string;

  // STATUS
  completed: boolean;       // determines if profile setup is done
}
