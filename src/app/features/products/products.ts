import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class ProductsPage implements OnInit {
  private readonly productsApi = inject(ProductService);
  private readonly cart = inject(CartService);

  readonly products = signal<Product[]>([]);
  readonly categories = signal<string[]>([]);
  readonly selectedCategory = signal<string>('all');
  readonly loading = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    this.productsApi.getCategories().subscribe((cats) => this.categories.set(cats));
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set('');
    const category = this.selectedCategory();
    const request =
      category === 'all'
        ? this.productsApi.getProducts()
        : this.productsApi.getByCategory(category);

    request.subscribe((items) => {
      this.products.set(items);
      this.loading.set(false);
      if (!items.length) {
        this.error.set('Could not load products. Check your connection and try again.');
      }
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
    this.loadProducts();
  }

  addToCart(product: Product, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.cart.add(product);
  }
}
