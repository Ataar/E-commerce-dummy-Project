import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IProduct } from 'src/app/modules/product';
import { ProductService } from 'src/app/shared/services/product.service';
import { SnackBarService } from '../../services/snack-bar.service';
import { CartService } from '../../services/cart.service';

@Component({
selector: 'app-product-details',
templateUrl: './product-details.component.html',
styleUrls: ['./product-details.component.scss']
})
export class ProductDetailComponent implements OnInit {

product!: IProduct;
selectedImage!: string;



activeTab: 'description' | 'reviews' | 'shipping' = 'description';

constructor(
private route: ActivatedRoute,
private productService: ProductService,
private snackBarService: SnackBarService,
private router: Router,
private cartService: CartService
) {}

ngOnInit(): void {
const id = Number(this.route.snapshot.paramMap.get('id'));

this.productService.getProductById(id).subscribe(res => {
this.product = res;
this.selectedImage = this.product.thumbnail;
});
}

/* IMAGE CHANGE */
changeImage(img: string) {
this.selectedImage = img;
}

/* TAB CHANGE */
setTab(tab: 'description' | 'reviews' | 'shipping') {
this.activeTab = tab;
}

/* ADD TO CART */


cartCount = 0;
maxCartLimit = 2;
isenabled = false;
addToCart(product: IProduct) {
if (this.cartCount < this.maxCartLimit) {
this.cartCount++;
this.snackBarService.openSnackBar(
`${this.cartCount} product added to cart 🛒`
);
this.cartService.addToCart(product);

} else {
this.snackBarService.openSnackBar(
`You can not add more than ${this.maxCartLimit} products ❌`
);
this.isenabled = true;
}


}

/* PAYMENT MODAL */
showPayment = false;

openPayment() {
this.showPayment = true;
}

closePayment() {
this.showPayment = false;
}

payNow(form: any) {
if (form.invalid) return;

console.log(form.value);
this.snackBarService.openSnackBar('Payment Successful ✅');

form.resetForm();
this.closePayment();
}


goHome() {
  this.router.navigate(['/home']);
}

}
