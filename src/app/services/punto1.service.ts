import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Punto1Service {
  private apiUrl = 'https://imdb-top-100-movies.p.rapidapi.com/';


  constructor(private http: HttpClient) { }

  getMovies(): Observable<any> {

    const headers = new HttpHeaders({
      'x-rapidapi-key': 'c861bd980bmshb18184781860f67p1578bcjsn77b7034cb25c',
      'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com'

    });

    return this.http.get(this.apiUrl,{headers});

  }


}
