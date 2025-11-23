import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserProfile } from '../models/user-profile.model';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiBaseUrl = 'http://localhost:5261/api';
  private userSubject = new BehaviorSubject<UserProfile | null>(null);
  private userProfile: UserProfile | null = null;


  private token: string | null = localStorage.getItem('token'); 
  user$ = this.userSubject.asObservable();

  constructor(private router: Router, private http: HttpClient) {}

  // LOGIN
login(credentials: User): Observable<any> {
  return this.http.post<any>(`${this.apiBaseUrl}/Auth/login`, credentials).pipe(
    tap(res => {
      this.token = res.token;
      localStorage.setItem('token', res.token); // Save token

      const profile: UserProfile = {
        id: res.user.id,
        firstName: res.user.firstName,
        lastName: res.user.lastName,
        email: res.user.email,
        role: res.user.role ?? 'tenant',
        completed: res.user.completed ?? false,
        phone: res.user.phone ?? '',
        bio: res.user.bio ?? ''
      };

      this.userSubject.next(profile);
      this.userProfile = profile; // ✅ store locally for getUserProfile/getUser
    })
  );
}


  logout() {
    this.token = null;
    localStorage.removeItem('token'); // 🔥 Clear token
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return this.token || localStorage.getItem('token');
  }

  // User Profile
  setUserProfile(profile: UserProfile) {
     this.userProfile = profile; // <-- store locally
    this.userSubject.next(profile);
  }

  private getAuthHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.getToken()}`
    });
  }

getUserProfile(): UserProfile | null {
  return this.userProfile;
}

getUser(): UserProfile | null {
  return this.userProfile;
}

setToken(token: string) {
  this.token = token;
  localStorage.setItem('token', token);
}

}
