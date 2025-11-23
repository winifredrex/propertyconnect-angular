import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../backendservices/profile.service';
import { AuthService } from '../../services/auth.service';
import { UserProfile } from '../../models/user-profile.model';
import { ToastComponent } from '../../toast/toast.component';
import { ToastService } from '../../services/toast.service';

@Component({
selector: 'app-complete-profile',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './complete-profile.component.html',
styleUrls: ['./complete-profile.component.scss']
})
export class CompleteProfileComponent implements OnInit {
profile: UserProfile = {
id: 0,
firstName: '',
lastName: '',
email: '',
role: 'tenant',
phone: '',
bio: '',
address: '',
city: '',
state: '',
profileImageUrl: '',
completed: false
};

selectedImage!: File;
previewImage: string | ArrayBuffer | null = null;
isLoading = false;
greeting = '';

constructor(
private profileService: ProfileService,
private authService: AuthService,
private router: Router,
private toastService: ToastService
) {}

ngOnInit() {
const token = this.authService.getToken();
console.log('JWT token:', token);


if (!token) {  
  this.router.navigate(['/login']);  
  return;  
}  

this.isLoading = true;  
this.profileService.getCurrentProfile().subscribe({  
  next: (data: any) => {  
    this.profile = { ...this.profile, ...data };  
    console.log('Retrieved user profile:', this.profile); // ✅ debug 
    this.greeting = this.profile.firstName || ''; 
    this.isLoading = false;  
  },  
  error: (err) => {  
    console.error('Failed to fetch profile', err);  
    this.isLoading = false;  
  }  
});  


}

onImageSelected(event: any) {
if (event.target.files && event.target.files.length > 0) {
this.selectedImage = event.target.files[0];
const reader = new FileReader();
reader.onload = () => (this.previewImage = reader.result);
reader.readAsDataURL(this.selectedImage);
}
}

async onSubmit() {
this.isLoading = true;


try {  
  // 1️⃣ Update profile text on backend  
  await this.profileService.updateCurrentProfile(this.profile).toPromise();  

  // 2️⃣ Upload image if selected  
  if (this.selectedImage) {  
    const uploadResponse: any = await this.profileService  
      .uploadCurrentProfileImage(this.selectedImage)  
      .toPromise();  
    this.profile. profileImageUrl = uploadResponse.ImageUrl;  
  }  

  this.profile.completed = true;  

  // 3️⃣ Update AuthService user$ so all components get the updated user  
  this.authService.setUserProfile(this.profile);  

  console.log('Profile updated and propagated to AuthService.user$', this.profile);  

          this.toastService.show({
            text: `Profile Saved Successful!`,
            type: 'success',
            duration: 3000 // 3 seconds
          });

  // 4️⃣ Navigate based on role  
  this.router.navigate([this.profile.role === 'landlord' ? '/landlord-dashboard' : '/tenant-dashboard']);  
} catch (err) {  
  console.error('Profile update failed:', err);  
  alert('Failed to save profile. Please try again.');  
} finally {  
  this.isLoading = false;  
}  


}
}
