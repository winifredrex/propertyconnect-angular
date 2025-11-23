// signup.component.ts
import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';
import { UserProfile } from '../../models/user-profile.model';
import { ToastService } from '../../services/toast.service';
import { HttpClient } from '@angular/common/http';

declare const google: any;

@Component({
selector: 'app-signup',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './signup.component.html',
styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements AfterViewInit {
firstName = '';
lastName = '';
email = '';
password = '';
confirmPassword = '';

constructor(
private router: Router,
private authService: AuthService,
private http: HttpClient,
private toastService: ToastService
) {}

ngAfterViewInit() {
const renderGoogleButton = () => {
const googleDiv = document.getElementById('googleBtn');
if (googleDiv && typeof google !== 'undefined' && google.accounts) {
google.accounts.id.initialize({
client_id: 'YOUR_GOOGLE_CLIENT_ID',
callback: (response: any) => {
const token = response.credential;
const payload = JSON.parse(atob(token.split('.')[1]));
this.authService.setUserProfile(payload as UserProfile);
this.router.navigate(['/complete-profile']);
},
});
google.accounts.id.renderButton(googleDiv, { theme: 'outline', size: 'large', width: '100%' });
} else {
setTimeout(renderGoogleButton, 100);
}
};
renderGoogleButton();
}

signup() {
if (!this.firstName || !this.lastName || !this.email || !this.password || !this.confirmPassword) {
alert('Please fill all fields');
return;
}
if (this.password !== this.confirmPassword) {
alert('Passwords do not match');
return;
}


const newUser: User = {
  Id: 0,
  First_Name: this.firstName,
  Last_Name: this.lastName,
  Email: this.email,
  Password: this.password
};

// 1️⃣ Register user
this.http.post('http://127.0.0.1:5261/api/Signup', newUser).subscribe({
  next: () => {
    // 2️⃣ Auto-login after signup
    this.authService.login({ Email: newUser.Email, Password: newUser.Password } as User).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        const completeUser: UserProfile = {
          id: res.user.Id,
          firstName: res.user.First_Name,
          lastName: res.user.Last_Name,
          email: res.user.Email,
          role: res.user.Role ?? 'tenant',
          completed: res.user.Completed ?? false,
          phone: res.user.Phone ?? '',
          bio: res.user.Bio ?? ''
        };
        this.authService.setUserProfile(completeUser);
        this.toastService.show({
          text: `Signup & login successful! Welcome ${completeUser.firstName}!`,
          type: 'success',
          duration: 3000
        });
        setTimeout(() => this.router.navigate(['/complete-profile']), 3000);
      },
      error: (err) => {
        console.error(err);
        alert('Auto-login failed. Please login manually.');
      }
    });
  },
  error: (err) => {
    if (err.status === 409) alert('Email already exists!');
    else alert('Signup failed. Try again.');
    console.error(err);
  }
});


}
}
