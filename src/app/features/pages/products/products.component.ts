import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ProductsService } from '../../../core/services/products/products.service';
import { Iproduct } from '../../../shared/models/products/iproduct.interface';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';

import { NgxPaginationModule } from 'ngx-pagination';
@Component({
  selector: 'app-products',
  imports: [ProductCardComponent, NgxPaginationModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  productsService = inject(ProductsService);
  products: WritableSignal<Iproduct[]> = signal<Iproduct[]>([]);
  page: number = 1;
  totalNumberOfProducts: WritableSignal<number> = signal<number>(0);
  constructor() {}

  ngOnInit(): void {
    this.getProducts(this.page);
  }
  getProducts(page: number): void {
    this.productsService.getAllProducts(page).subscribe({
      next: (res) => {
        this.totalNumberOfProducts.set(res.results);
        this.products.set(res.data);
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      },
    });
  }
  changePage(newPage: number): void {
    this.page = newPage;
    console.log(this.page);

    this.getProducts(this.page);
  }
}
