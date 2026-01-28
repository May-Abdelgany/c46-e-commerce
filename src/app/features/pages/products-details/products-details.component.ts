import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductDetailsService } from '../../../core/services/product-details/product-details.service';
import { Iproduct } from '../../../shared/models/products/iproduct.interface';


@Component({
  selector: 'app-products-details',
  imports: [],
  templateUrl: './products-details.component.html',
  styleUrl: './products-details.component.css',
})
export class ProductsDetailsComponent {
  // activatedRoute
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly productDetailsService = inject(ProductDetailsService);
  productId: string | null = null;
  product: WritableSignal<Iproduct | null> = signal<Iproduct | null>(null);
  ngOnInit(): void {
    this.getProductId();
  }
  getProductId() {
    this.activatedRoute.paramMap.subscribe({
      next: (res) => {
        this.productId = res.get('id');
        this.getProduct(this.productId);
      },
    });
  }

  getProduct(id: string | null) {
    this.productDetailsService.getProductDetails(id).subscribe({
      next: (res) => {
        this.product.set(res.data);
      },
      error: (err) => {
        console.error('Error fetching product details:', err);
      },
    });
  }
}
