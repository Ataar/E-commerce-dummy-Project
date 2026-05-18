import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

cartCount = 0;

constructor(private cartService: CartService) {}

ngOnInit() {
  this.cartService.cartItemsObservable$.subscribe(() => {
    this.cartCount = this.cartService.getTotalCount();
  });
}
 

  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu() {
    this.isMenuOpen = false;
  }
}


