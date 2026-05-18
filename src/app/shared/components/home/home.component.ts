import { Component, OnInit } from '@angular/core';
import { IProduct } from 'src/app/modules/product';
import { ProductService } from 'src/app/shared/services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  products: Array<IProduct> = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getAllProducts(100).subscribe({
      next: (res) => {
        this.products = res.products;
      },
      error: (err) => {
        console.error('Product API failed', err);
      }
    });
  }
}
