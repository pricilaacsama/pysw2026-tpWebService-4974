import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Punto5Service {

  constructor(private http:HttpClient) { }

  buscarMusica(texto: string): Observable<any> {

    return this.http.get(
      `https://itunes.apple.com/search?term=${texto}&entity=song&limit=20`
    );

  }
  

}
