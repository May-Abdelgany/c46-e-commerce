import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Isignup, SignupData } from '../../../shared/models/signup/isignup';
import { signInData } from '../../../shared/models/isignin/isignin';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  apiUrl: string = environment.apiUrl;
  constructor(private readonly http: HttpClient) {}

  signUp(data: Partial<SignupData>): Observable<Isignup> {
    return this.http.post<Isignup>(`${this.apiUrl}/auth/signup`, data);
  }

  logIn(data: Partial<signInData>): Observable<Isignup> {
    return this.http.post<Isignup>(`${this.apiUrl}/auth/signin`, data);
  }
}
