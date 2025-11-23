import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  first_Name: string;
  last_Name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class SignupService {
  private apiUrl = 'http://localhost:5261/api/signup'; // Your API endpoint

  constructor(private http: HttpClient) { }

  signup(user: User): Observable<any> {
    return this.http.post(this.apiUrl, user);
  }
}
