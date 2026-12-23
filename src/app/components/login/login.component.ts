import { Component, OnInit } from '@angular/core';
import { FormBuilder, NgForm, Validators } from '@angular/forms';
import { Route, Router } from '@angular/router';
import { Admin } from '../admin/admin';
import { AdminService } from '../admin/admin.service';
import { AuthService } from '../admin/auth.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  admin = new Admin();
  erroMessage = '';
  ted:boolean=false;
  
  constructor(private adminService:AdminService,private routerObj:Router, private authService: AuthService,) {
    
   }
  
  ngOnInit(): void {
  }


  loginAdmin() {
  this.erroMessage = '';

  this.adminService.loginAdminFromRest(this.admin).subscribe({
    // next: (data: any) => {
    //   console.log('User successfully logged in', data);
    //   localStorage.setItem('adminEmail', data.email);
    //   localStorage.setItem('adminName', data.fullName);
    //   this.routerObj.navigate(['/home'], { replaceUrl: true });
    // },
    next: (data: any) => {
      localStorage.setItem('token', data.token);
      localStorage.setItem('adminEmail', data.email);
      localStorage.setItem('adminName', data.fullName);
      this.routerObj.navigate(['/home'], { replaceUrl: true });
    },
  
    error: (error) => {
      console.log('Exception occurred', error);
      if (error.status === 401) {
        this.erroMessage = 'Invalid email or password. Please try again.';
      } else if (error.status === 404) {
        this.erroMessage = 'User not found. Please register first.';
      } else if (error.status === 500) {
        this.erroMessage = 'Server error. Please try again later.';
      } else {
        this.erroMessage = 'Unable to connect to server. Please try again.';
      }
    }
  });
}


  // loginAdmin(){
     
  //   this.adminService.loginAdminFromRest(this.admin).subscribe(
  //     data=>{
  //       console.log("User successfully logged IN")

  //       localStorage.setItem('adminEmail',this.admin.admin_email);
  //       localStorage.setItem('adminName',this.admin.admin_name);
  //       // this.authService.login(response.token); 
  //       // this.routerObj.navigate(['admin/home']), { replaceUrl: true });
  //       this.routerObj.navigate(['admin/home'], { replaceUrl: true });
  //     },
  //     error => {
  //       console.log("Exception occured")
  //       // this.erroMessage = "Bad credentails, Please Enter the correct ones"
  //       if (error.status === 401) {
  //       // this.erroMessage = "Invalid credentials. Please try again.";
  //       alert("Invalid credentials. Please try again.");
  //     } else if (error.status === 404) {
  //       alert("User not found. Please register first.");
  //     } else if (error.status === 500) {
  //        alert("Server error. Please try again later.");
  //     }else{
  //       alert("Something went wrong. Please try again later.");
  //     }
  //     }
  //     )
      
  // }

}
