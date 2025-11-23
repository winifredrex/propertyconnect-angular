import { Component, AfterViewInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user';
import { UserProfile } from '../../models/user-profile.model'; // 👈 FIX: Import UserProfile here!
declare const google: any;
import { ToastComponent } from '../../toast/toast.component';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements AfterViewInit {
  email = '';
  password = '';

constructor(private router: Router, private authService: AuthService,  private toastService: ToastService ) {}
  
ngAfterViewInit(): void {
  setTimeout(() => {
    const googleDiv = document.getElementById('googleBtn');
    if (googleDiv) {
      google.accounts.id.initialize({
        client_id: '1083375494421-l4m8gejsbv9sim7e43ij3leouev1j6qh.apps.googleusercontent.com',
        callback: (response: any) => {
          const token = response.credential;
          const payload = JSON.parse(atob(token.split('.')[1]));
          this.authService.setUserProfile(payload as UserProfile);
          console.log('✅ Logged in as:', payload);
          this.router.navigate(['/complete-profile']);
        },
      });

      google.accounts.id.renderButton(googleDiv, {
        theme: 'outline',
        size: 'large',
        width: '100%',
      });
    } else {
      console.error('❌ Google button container not found');
    }
  }, 100); // 100ms delay is usually enough


  google.accounts.id.renderButton(
    document.getElementById('googleBtn'),
    { theme: 'outline', size: 'large', width: '100%' }
  );
}

//   login() {
//     console.log('Email login:', this.email);
//     this.router.navigate(['/']);
//   const storedUser = localStorage.getItem('user');

//   if (!storedUser) {
//     alert('No user found. Please sign up first.');
//     return;
//   }

//   const user = JSON.parse(storedUser);

//   if (this.email === user.email && this.password === user.password) {
//     alert('✅ Login successful!');
//     this.router.navigate(['/complete-profile']);
//   } else {
//     alert('❌ Invalid email or password.');
//   }
// }

// src/app/pages/login/login.component.ts

// ... (component code)

// Inside login.component.ts

// Assuming you have properties: email: string, password: string

login() {
    // 1. Basic validation (ensure fields are filled)
    if (!this.email || !this.password) {
        alert('Please enter your email and password.');
        return;
    }

    // 2. Prepare the payload using the C# model structure
    const userPayload: User = {
        Email: this.email,
        Password: this.password
    } as User;

    this.authService.login(userPayload).subscribe({
          next: (apiUser: any) => {
            // Map PascalCase or snake_case to camelCase
            const completeUser: UserProfile = {
              id: apiUser.Id ?? apiUser.id,
              firstName: apiUser.FirstName ?? apiUser.first_Name ?? '',
              lastName: apiUser.LastName ?? apiUser.last_Name ?? '',
              email: apiUser.Email ?? apiUser.email ?? '',
              role: apiUser.Role ?? '',       // default if backend returns null
              completed: apiUser.Completed ?? false,
              phone: apiUser.Phone ?? '',
              bio: apiUser.Bio ?? ''
            };

            this.authService.setUserProfile(completeUser);

          this.toastService.show({
            text: `Login successful! Welcome ${completeUser.firstName || completeUser.email.split('@')[0]}!`,
            type: 'success',
            duration: 3000
          });


            setTimeout(() => {
              this.router.navigate(['/complete-profile']);
            }, 3000);
          },
        error: (err) => {
            // Handle 401 (Unauthorized) and 404 (Not Found) errors
            if (err.status === 401 || err.status === 404) {
                alert('Invalid email or password. Please try again.');
            } else {
                alert('Login failed due to a server error.');
            }
            console.error(err);
        }
    });
}


ngOnInit() {
  document.body.classList.add('login-page');
}

ngOnDestroy() {
  document.body.classList.remove('login-page');
}

}
