import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {jwtDecode} from 'jwt-decode';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isAuthenticated : boolean = false;
  roles : any ;
  username : any;
  accessToken! :any ;
  constructor(private http:HttpClient,private router : Router) { }
  public login(username:string, password : string){
    let options = {
      headers : new HttpHeaders().set("Content-type","application/x-www-form-urlencoded")
    }
    let params = new HttpParams()
      .set("username",username).set("password",password);
    return this.http.post("http://localhost:8085/auth/login",params,options);
  }

  loadProfile(token: string) {
    if (!token || typeof token !== 'string') {
      console.error('Token invalide:', token);
      return;
    }
    this.isAuthenticated = true;
    this.accessToken = token;
    const decodeJwt: any = jwtDecode(this.accessToken);
    this.username = decodeJwt.sub;
    this.roles = decodeJwt.scope;
    window.localStorage.setItem('accessToken', this.accessToken);
    window.localStorage.setItem('username', this.username);
    window.localStorage.setItem('roles', JSON.stringify(this.roles));
  }

  logout() {
    this.isAuthenticated=false;
    this.accessToken=undefined;
    this.username=undefined;
    this.roles=undefined;
    window.localStorage.removeItem('accessToken');
    window.localStorage.removeItem('username');
    window.localStorage.removeItem('roles');
    this.router.navigate(['/login']);

  }

  loadJwtTokenFromLocalStorage() {
    let token = window.localStorage.getItem('accessToken');
    this.accessToken = token;
    this.username = window.localStorage.getItem('username');
    this.roles = JSON.parse(window.localStorage.getItem('roles') || '[]');

    if (token) {
      this.loadProfile(token);
      this.router.navigate(['/admin/customers']);
    }
  }

}
