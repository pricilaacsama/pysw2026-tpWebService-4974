import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Punto3Service {

  constructor(private http: HttpClient) {}

  public getListMonedas(): Observable<any> {
    const headers = new HttpHeaders({
      'apikey': 'qRnHirtZSuLD5QKwkRR8xQRPPDiZXZlK'
    });

    return this.http.get("https://api.apilayer.com/currency_data/list", { headers });
  }

  public getConversionMoneda(from: string, to: string, amount: number): Observable<any> {
    const headers = new HttpHeaders({
      'apikey': 'qRnHirtZSuLD5QKwkRR8xQRPPDiZXZlK'
    });
    const params = { from, to, amount: amount.toString() };

    return this.http.get("https://api.apilayer.com/currency_data/convert", { headers, params }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error al convertir la moneda:', error.message);
        return throwError(() => new Error('Error en la conversión.'));
      })
    );
  }


}
