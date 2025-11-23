import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserProfile } from '../models/user-profile.model';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private apiUrl = 'http://localhost:5261/api/Profile';

  constructor(private http: HttpClient, private authService: AuthService) {}

  getCurrentProfile(): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.apiUrl}/me`, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.authService.getToken()}`
      })
    });
  }

  updateCurrentProfile(profileData: UserProfile): Observable<any> {
    const backendData = {
      role: profileData.role,
      phone: profileData.phone,
      address: profileData.address,
      city: profileData.city,
      state: profileData.state,
      bio: profileData.bio,
      profileImageUrl: profileData.profileImageUrl,
      completed: profileData.completed
    };

    return this.http.put(`${this.apiUrl}/me`, backendData, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.authService.getToken()}`
      })
    });
  }

  uploadCurrentProfileImage(imageFile: File): Observable<any> {
    const formData = new FormData();
    formData.append('File', imageFile, imageFile.name);

    return this.http.post(`${this.apiUrl}/me/upload-image`, formData, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.authService.getToken()}`
      })
    });
  }
}
