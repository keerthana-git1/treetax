import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Admin } from './admin';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  

  constructor(private httpClient:HttpClient) { }

  loginAdminFromRest(admin: Admin): Observable<any> {
  return this.httpClient.post('http://localhost:9090/api/auth/login', {
    email: admin.admin_email,
    password: admin.admin_password
  });
}

  // public loginAdminFromRest(admin:Admin):Observable<any>{
  //   return this.httpClient.post<any>("http://localhost:8080/admin/login",admin, { responseType: 'text' as 'json'});
  // }

  public registerAdminRest(admin: Admin):Observable<any> {
    return this.httpClient.post<any>("http://localhost:8080/admin/register",admin, { responseType: 'text' as 'json' }); 
  }
}
