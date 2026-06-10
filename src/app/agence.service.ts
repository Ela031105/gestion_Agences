import { Injectable } from "@angular/core";
import { HttpClient , HttpHeaders} from "@angular/common/http";
import { Observable } from "rxjs";

export interface Agence{
    id?:number;
    nom:string;
    ville:string;
}
@Injectable({
    providedIn: 'root'
})
export class AgenceService{
    //Spring Boot backend url
    private apiUrl= 'http://localhost:8081/api/agences';

    constructor(private http:HttpClient){}
    private getAuthHeaders(): HttpHeaders {
  const token = localStorage.getItem('token');

  return new HttpHeaders({
    Authorization: `Bearer ${token}`
  });
}


    //GET /api/agences
    getAll():Observable<Agence[]>{
       return this.http.get<Agence[]>(this.apiUrl, {
  headers: this.getAuthHeaders()
      });
 
    }

     // GET /api/agences/{id}
    getById(id: number): Observable<Agence> {
   return this.http.get<Agence>(`${this.apiUrl}/${id}`, {
  headers: this.getAuthHeaders()
});
  }
  
  // POST /api/agences
  add(agence: Agence): Observable<Agence> {
    return this.http.post<Agence>(this.apiUrl, agence, {
  headers: this.getAuthHeaders()
});

  }

  // PUT /api/agences/{id}
  update(id: number, agence: Agence): Observable<Agence> {
    return this.http.put<Agence>(`${this.apiUrl}/${id}`, agence, {
  headers: this.getAuthHeaders()
});

  }

  // DELETE /api/agences/{id}
  delete(id: number): Observable<void> {
   return this.http.delete<void>(`${this.apiUrl}/${id}`, {
  headers: this.getAuthHeaders()
});

  }
}