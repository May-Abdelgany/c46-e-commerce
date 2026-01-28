import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { Iresult } from '../../../shared/models/result/iresult.interface';
import { Iproduct } from '../../../shared/models/products/iproduct.interface';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}

  getAllProducts(page: number = 1): Observable<Iresult<Iproduct[]>> {
    return this.http.get<Iresult<Iproduct[]>>(this.apiUrl + '/products?page=' + page + '&limit=10');
  }
}
