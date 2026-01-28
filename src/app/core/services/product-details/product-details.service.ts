import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { Iproduct } from '../../../shared/models/products/iproduct.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductDetailsService {
  apiUrl: string = environment.apiUrl;
  constructor(private readonly http: HttpClient) {}

  getProductDetails(id: string | null): Observable<{ data: Iproduct }> {
    return this.http.get<{ data: Iproduct }>(this.apiUrl + `/products/${id}`);
  }
}
