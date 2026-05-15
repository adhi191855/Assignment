import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class DataService {

  private apiUrl = "http://localhost:5000/claim";

  constructor(private http: HttpClient) { }

  getClaims(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getClaim(id:number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  addClaim(claim:any): Observable<any> {
    return this.http.post<any>(this.apiUrl, claim);
  }

  updateClaim(id:number, claim:any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, claim);
  }

  deleteClaim(id:number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}