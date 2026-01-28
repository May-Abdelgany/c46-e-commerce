import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { Iresult } from '../../../shared/models/result/iresult.interface';
import { Icategory } from '../../../shared/models/categories/icategory.interface';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  apiUrl: string = environment.apiUrl;

  constructor(private readonly http: HttpClient) {}
  getAllCategories(): Observable<Iresult<Icategory[]>> {
    return this.http.get<Iresult<Icategory[]>>(this.apiUrl + '/categories');
  }
}
