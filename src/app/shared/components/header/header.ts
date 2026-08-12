import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <a routerLink="/" class="brand">ShopLite</a>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Products</a>
        <a routerLink="/cart" routerLinkActive="active" class="cart-link">
          Cart
          @if (cart.totalCount() > 0) {
            <span class="badge">{{ cart.totalCount() }}</span>
          }
        </a>
      </nav>
    </header>
  `,
  styles: `
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 0.9rem 1.25rem;
      background: #0f172a;
      color: #f8fafc;
      position: sticky;
      top: 0;
      z-index: 10;
    }
    .brand {
      color: inherit;
      text-decoration: none;
      font-weight: 700;
      font-size: 1.15rem;
      letter-spacing: 0.02em;
    }
    nav {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    nav a {
      color: #cbd5e1;
      text-decoration: none;
      font-size: 0.95rem;
    }
    nav a:hover,
    nav a.active {
      color: #fff;
    }
    .cart-link {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
    }
    .badge {
      background: #38bdf8;
      color: #0f172a;
      border-radius: 999px;
      min-width: 1.35rem;
      height: 1.35rem;
      display: inline-grid;
      place-items: center;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0 0.35rem;
    }
  `,
})
export class Header {
  readonly cart = inject(CartService);
}
