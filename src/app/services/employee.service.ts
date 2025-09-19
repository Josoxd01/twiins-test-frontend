import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private base = environment.apiBase + '/employee'; // '/api/employee'

  constructor(private http: HttpClient) {}

  list(): Observable<any>   { return this.http.get(this.base); }
  create(payload: any): Observable<any> { return this.http.post(this.base, payload); }
  get(id: number): Observable<any>      { return this.http.get(this.base + '/' + id); }
  update(id: number, payload: any): Observable<any> { return this.http.put(this.base + '/' + id, payload); }
  delete(id: number): Observable<any>   { return this.http.delete(this.base + '/' + id); }
}
