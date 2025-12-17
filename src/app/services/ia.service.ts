import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { PredictResponse } from '../utils/responseInterfaces/predictResponse.interface';
import { catchError, Observable, of, tap } from 'rxjs';

@Injectable({providedIn: 'root'})
export class IAService {

  //Servicios
  httpClient = inject(HttpClient);
  dataResponse = signal<PredictResponse | null>(null);

  //Metodos
  predict(data: any): Observable<PredictResponse | null>{
    return this.httpClient.post<PredictResponse>("http://127.0.0.1:5000/predict",data).pipe(
      tap((data)=> this.dataResponse.set(data)),
      catchError(()=>{
        return of(null)
      })
    );
  }


}
