import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = environment.apiBase;

  constructor(private http: HttpClient) {}

  login(payload: { email: string; password: string }): Observable<any> {
    return this.http.post(this.base + '/login', payload).pipe(
      tap((res: any) => {
        const r = res || {};
        const token = r.token || r.access_token;
        if (token) {
          localStorage.setItem('token', token);
        }
      })
    );
  }

  register(payload: { name: string; email: string; password: string; password_confirmation?: string }) {
    return this.http.post(this.base + '/register', payload);
  }

  me() {
    return this.http.get(this.base + '/me');
  }

  logout() {
    localStorage.removeItem('token');
  }
}
