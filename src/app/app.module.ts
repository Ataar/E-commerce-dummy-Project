import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { TruncateTextPipe } from './pipes/truncate-text.pipe';
import { AppRoutingModule } from './app-routing.module';
import { HomeComponent } from './shared/components/home/home.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ProductDetailComponent } from './shared/components/product-details/product-details.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { CartComponent } from './shared/components/cart/cart.component';
@NgModule({
  declarations: [
    AppComponent,
     TruncateTextPipe,
     HomeComponent,
     ProductDetailComponent,
     NavbarComponent,
     CartComponent,
    ],
    imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatIconModule,
    MatButtonModule,
    MatSnackBarModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
    MatProgressSpinnerModule,
   ReactiveFormsModule
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
