import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ProductsService } from '../../../../../core/services/products/products.service';
import { Iproduct } from '../../../../../shared/models/products/iproduct.interface';
import { ProductCardComponent } from '../../../../../shared/components/product-card/product-card.component';
import { SlicePipe } from '@angular/common';

@Component({
  selector: 'app-products-section',
  standalone: true,
  imports: [ProductCardComponent,SlicePipe],
  templateUrl: './products-section.component.html',
  styleUrl: './products-section.component.css',
})
export class ProductsSectionComponent {
  private productsService = inject(ProductsService);
  products: WritableSignal<Iproduct[]> = signal<Iproduct[]>([]);
  constructor() {}

  ngOnInit(): void {
    this.getProducts();
  }
  getProducts(): void {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        this.products.set(res.data);
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      },
    });
  }
}
