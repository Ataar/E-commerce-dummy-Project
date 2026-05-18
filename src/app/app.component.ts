// import { Component, OnInit } from '@angular/core';
// import { ProductService } from './shared/services/product.service';
// import { IProduct } from './modules/product';

// @Component({
//   selector: 'app-root',
//   templateUrl: './app.component.html',
//   styleUrls: ['./app.component.scss']
// })

// export class AppComponent implements OnInit {
// products: IProduct[] = [];


// constructor(private productService: ProductService) {}

// toggleDescription: { [key: number]: boolean } = {};

// toggleDescriptionState(id: number) {
//   this.toggleDescription[id] = !this.toggleDescription[id];
// }


// ngOnInit() {
//   this.productService.getProducts().subscribe(res => {
//     this.products = res;
//   });
  
// }


// }


import { Component } from '@angular/core';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent{
 
}


