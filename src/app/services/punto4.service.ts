import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Punto4Service {

  private apiUrl ='https://open-ai-text-to-speech1.p.rapidapi.com/';

  constructor(private http: HttpClient) { }

  generarAudio(texto:string, voz:string): Observable<any>{
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': 'c861bd980bmshb18184781860f67p1578bcjsn77b7034cb25c',
      'X-RapidAPI-Host': 'open-ai-text-to-speech1.p.rapidapi.com'
    });
    const body = {
      model: 'tts-1',
      input: texto,
      voice: voz
    };

    return this.http.post(this.apiUrl, body, {headers,responseType: 'blob'});

  }



}
