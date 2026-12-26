import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './components/about/about.component';
import { AdminHomeComponent } from './components/admin/admin-home/admin-home.component';
import { AdminRegisterComponent } from './components/admin/admin-register/admin-register.component';
import { ContactComponent } from './components/contact/contact.component';
import { HomePageComponent } from './components/home-page/home-page.component';



// import { NoAuthGuard } from './components/admin/no-auth.guard';
import { LoginComponent } from './components/login/login.component';
import { FooterComponent } from './components/footer/footer.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  {path:'login',component:LoginComponent},
  {path:'admin/register',component:AdminRegisterComponent},
  {path:'admin/home',component:AdminHomeComponent},
  {path:'contacts',component:ContactComponent},
  {path:'about',component:AboutComponent},
  {path:'footer',component:FooterComponent},
  { path: '**', redirectTo: '' }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
