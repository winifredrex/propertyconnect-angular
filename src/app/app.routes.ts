import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { PropertyDetailComponent } from './pages/property-detail/property-detail.component';
import { AddPropertyComponent } from './pages/add-property/add-property.component';
import { CompleteProfileComponent } from './components/complete-profile/complete-profile.component';
import { LandlordDashboardComponent } from './landlord-dashboard/landlord-dashboard.component';
import { PropertiesComponent } from './components/properties/properties.component';
import { TransactionsComponent } from './components/transactions/transactions.component';
import { MessagesComponent } from './components/messages/messages.component';
import { ChatComponent } from './components/chat/chat.component';
import { TenantDashboardComponent } from './components/tenant-dashboard/tenant-dashboard.component';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { ToastComponent } from './toast/toast.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent, // ✅ pages that should show navbar
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'property/:id', component: PropertyDetailComponent },
      { path: 'add-property', component: AddPropertyComponent },
      { path: 'messages', component: MessagesComponent },
      { path: 'properties', component: PropertiesComponent },
      { path: '', redirectTo: '/home', pathMatch: 'full' },
    ],
  },

  // 🚫 Pages below won't show the navbar
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'complete-profile', component: CompleteProfileComponent },
  { path: 'landlord-dashboard', component: LandlordDashboardComponent },
  { path: 'tenant-dashboard', component: TenantDashboardComponent },



];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
