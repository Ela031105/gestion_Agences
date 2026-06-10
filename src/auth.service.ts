import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
@Injectable({
    providedIn: 'root'
})

export class AuthService {
      apiUrl = 'http://localhost:8081/api';
   
     constructor(private http: HttpClient) {}

     login(username: string, password: string): Observable<string> {
    return this.http.post<string>(
      `${this.apiUrl}/auth/login`,
      { username, password },
      { responseType: 'text'as 'json' }   // because backend returns token string
    );
  }
  register(username: string, password:string): Observable<string>{
    return this.http.post(
      `${this.apiUrl}/auth/register`,
      { username, password },
      { responseType: 'text' } 
    )as unknown as Observable<string>;
  }

   saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }
  
 isAuthenticated(): boolean {
    const token = this.getToken();
    return !!token;
  }
  getRole(): string | null {
  const token = this.getToken();
  if (!token) return null;

  try {
    const payloadBase64 = token.split('.')[1];
    const payloadJson = atob(payloadBase64);
    const payload = JSON.parse(payloadJson);

    return payload.role; // returns "ADMIN" or "USER"
  } catch (e) {
    return null;
  }
}


}