import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Punto2Service {
  private apiUrl = 'https://car-specs.p.rapidapi.com/v2/cars/makes';

  constructor(private http:HttpClient) { }

  getCarMakes(): Observable<any> {
    const headers = new HttpHeaders({
      'x-rapidapi-key': 'c861bd980bmshb18184781860f67p1578bcjsn77b7034cb25c',
      'x-rapidapi-host': 'car-specs.p.rapidapi.com'
    });
    return this.http.get(this.apiUrl, { headers });

  }

  getCarModels(marca:string): Observable<any>{
    const headers = new HttpHeaders({
      'x-rapidapi-key': 'c861bd980bmshb18184781860f67p1578bcjsn77b7034cb25c',
      'x-rapidapi-host': 'car-specs.p.rapidapi.com'
    })
    return this.http.get(`https://car-specs.p.rapidapi.com/v2/cars/makes/${marca}/models`,{headers});
  }


}
