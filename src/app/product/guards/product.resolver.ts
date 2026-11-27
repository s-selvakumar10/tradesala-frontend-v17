import { Injectable } from '@angular/core';
import { Router, RouterStateSnapshot, ActivatedRouteSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Product } from 'src/app/core/models/product';
import { ProductService } from 'src/app/core/services/product.service';

@Injectable({
  providedIn: 'root'
})
export class ProductResolver  {

  constructor(private productService: ProductService, private router: Router) {}

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<Product> {
    const productId = route.params['productid'];

    return this.productService.getProduct(productId).pipe(
      catchError(err => {
         console.error('Error fetching product:', err);
        if (err.status === 404) {         
          this.router.navigate(['' + productId + '/p/' + err?.error?.product]);
        } else {          
          this.router.navigate(['']);
        }        
        return of(new Product());
      })
    )
  }
}
