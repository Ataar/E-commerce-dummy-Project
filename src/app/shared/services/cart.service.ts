import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from 'src/app/modules/cart-item.interface';
import { IProduct } from 'src/app/modules/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartItems$ = new BehaviorSubject<CartItem[]>([]);

  cartItemsObservable$ = this.cartItems$.asObservable();

  /** Add product to cart */
  addToCart(product: IProduct) {
    const items = this.cartItems$.value;
    const existing = items.find(i => i.product.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ product, quantity: 1 });
    }

    this.cartItems$.next([...items]);
  }

  /** Total quantity for navbar badge */
  getTotalCount(): number {
    return this.cartItems$.value.reduce(
      (sum, item) => sum + item.quantity, 0
    );
  }

  /** Get items */
  getItems() {
    return this.cartItems$.value;
  }
}
