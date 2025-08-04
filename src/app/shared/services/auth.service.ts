import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { catchError, map, tap } from "rxjs/operators";
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  url = environment.backendUrl;
  authState = signal<boolean>(false);
  private isBrowser: boolean = false;

  constructor(private http: HttpClient,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: any) {
    this.isBrowser = isPlatformBrowser(this.platformId);
    console.log("isBrowser:", this.isBrowser);
    // Check for a valid token only in the browser
    
  }

  checkAuthStatus(): Observable<boolean> {
    return this.http.get<{ status: boolean }>(this.url + '/vendor/authstatus').pipe(
      map((res) => {
        console.log("api call made:", res);
        /* if (this.isBrowser) {
          const user = localStorage.getItem('user');
          console.log("user in local storage:", user);
          if (user) {
            return true;
          }
        } */
        this.authState.set(res.status);
        return res.status;
      }),
      catchError(() => {
        console.error('Error checking auth status');
        this.authState.set(false);
        return of(false);
      })
    );
  }


  getAuthState() {
    // const user = localStorage.getItem('user');
    return this.authState().valueOf();
  }

  login(data: any): Observable<any> {

    return this.http.post(this.url + '/vendor/login', data)
  }

  register(data: any): Observable<any> {
    return this.http.post(this.url + '/vendor/register', data)
  }

  logout(): Observable<object> {
    return this.http.post(this.url + '/vendor/logout', {})
  }
}
