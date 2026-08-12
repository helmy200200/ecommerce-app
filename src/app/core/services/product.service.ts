import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, shareReplay } from 'rxjs';
import { Product } from '../models/product.model';

const API = 'https://fakestoreapi.com';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private categories$?: Observable<string[]>;

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${API}/products`).pipe(
      catchError((err) => {
        console.error('Failed to load products', err);
        return of([]);
      })
    );
  }

  getProduct(id: number): Observable<Product | null> {
    return this.http.get<Product>(`${API}/products/${id}`).pipe(
      catchError((err) => {
        console.error('Failed to load product', err);
        return of(null);
      })
    );
  }

  getCategories(): Observable<string[]> {
    if (!this.categories$) {
      this.categories$ = this.http.get<string[]>(`${API}/products/categories`).pipe(
        catchError((err) => {
          console.error('Failed to load categories', err);
          return of([]);
        }),
        shareReplay(1)
      );
    }
    return this.categories$;
  }

  getByCategory(category: string): Observable<Product[]> {
    return this.http
      .get<Product[]>(`${API}/products/category/${encodeURIComponent(category)}`)
      .pipe(
        catchError((err) => {
          console.error('Failed to load category products', err);
          return of([]);
        })
      );
  }
}
