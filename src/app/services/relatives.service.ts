import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RelativesService {
  private base = environment.apiBase + '/relative';

  constructor(private http: HttpClient) {}

  list()              { return this.http.get(this.base); }
  get(id: number)     { return this.http.get(this.base + '/' + id); }
  create(payload: any){ return this.http.post(this.base, payload); }
  update(id: number, payload: any) { return this.http.put(this.base + '/' + id, payload); }
  delete(id: number)  { return this.http.delete(this.base + '/' + id); }
}
