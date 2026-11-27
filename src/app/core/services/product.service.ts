import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { catchError, delay, filter, map, shareReplay, tap } from 'rxjs/operators';

import { Product, Review, Attributes, PriceRange } from '../models/product';
import { ApiService } from 'src/app/shared/services/api.service';
import { ActivatedRoute, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private api: ApiService, private route: ActivatedRoute, private router: Router) {}

  getProduct(product_slug: string): Observable<any> {
    return this.api
      .get<any>(`v1/product/${product_slug}`)
      .pipe(
        tap((resp) => {
          console.log('Product response:', resp);         
          
        }),
        map(({product}) => product),
        catchError((err) => {
          if (err?.status === 404) {
             this.router.navigateByUrl(`${'/' + product_slug + '/p/' + err?.error?.product}`);
          }
          throw err;
        })
      );
  }

  getAllProducts(filters: {}): Observable<{ meta: any; products: Product[] }> {
    return this.api
      .postApi(`v1/products`, filters)
      .pipe(map((resp) => resp.body));
  }

  getProductFilters(filters: {}): Observable<{ meta: any; products: Product[] }> {
    return this.api
      .postApi(`v1/product/get-filters-data`, filters)
      .pipe(map((resp) => resp.body));
  }

  getTrendingProducts(): Observable<Array<Product>> {
    return this.api
      .getAll<{ products: Array<Product> }>('v1/products/trending')
      .pipe(shareReplay(1), map((resp) => resp.products));
  }

  getFeaturedProducts(): Observable<Array<Product>> {
    return this.api
      .getAll<{ products: Array<Product> }>('v1/products/featured')
      .pipe(shareReplay(1), map((resp) => resp.products));
  }

  getNewArraivalProducts(): Observable<Array<Product>> {
    return this.api
      .getAll<{ products: Array<Product> }>('v1/products/latest')
      .pipe(shareReplay(1), map((resp) => resp.products));
  }

  getSpecialProducts(): Observable<Array<Product>> {
    return this.api
      .getAll<{ products: Array<Product> }>('v1/products/special')
      .pipe(shareReplay(1), map((resp) => resp.products));
  }
  
  getOtherProducts(): Observable<any> {
    return this.api
      .getAll<any>('v1/products/best')
      .pipe(shareReplay(1), map((resp) => resp));
  }

  getRelatedProducts(product_slug: string): Observable<Array<Product>> {
    return this.api
      .getAll<{ products: Array<Product> }>(`v1/products/${product_slug}/related`)
      .pipe(shareReplay(1), map((resp) => resp.products));
  }

  getRecommendedProducts(product_slug: string): Observable<Array<Product>> {
    return this.api
      .getAll<{ products: Array<Product> }>(`v1/products/${product_slug}/recommended`)
      .pipe(
        shareReplay(1), 
        delay(0),
        map((resp) => resp.products)
      );
  }
  getSellerProducts(product_slug: string): Observable<Array<Product>> {
    return this.api
      .getAll<{ products: Array<Product> }>(`v1/products/${product_slug}/seller-product`)
      .pipe(map((resp) => resp.products));
  }
  getProductPriceRange(slug: string): Observable<PriceRange>{
    return this.api     
      .get<PriceRange>(`v1/products/${slug}/get-price`)
      .pipe(map((resp) => resp));
  }

  // REVIEW
  storeProductReview(
    product_slug: string,
    rating: number,
    review: string
  ): Observable<any> {
    const url = `v1/product/${product_slug}/review`;

    return this.api.postApi(url, {
      rating: rating,
      review: review,
    });
  }

  getProductReviews(product_slug: string): Observable<Array<Review>> {
    return this.api
      .getAll<{ reviews: Array<Review> }>(`v1/product/${product_slug}/review`)
      .pipe(map((resp) => resp.reviews));
  }

  getAllReviews(user_id: string): Observable<Array<Review>> {
    return this.api
      .getAll<{ reviews: Array<Review> }>(`v1/reviews/${user_id}`)
      .pipe(
        delay(0),
        map((resp) => resp.reviews)
      );
  }

  checkPincode(postData): Observable<any>{
    return this.api.postApi('v1/shipping-rate-estimate', postData).pipe(      
      map((resp) => resp.body)
    );
  }

  getCollection(slug): Observable<any>{
    return this.api.get<{data: any}>(`v1/collection/${slug}`).pipe(      
      map((resp) => resp.data)
    );
  }
  getCollectionProductList(param): Observable<any>{
    return this.api.postApi('v1/collection/product-list', param).pipe(
      map((resp) => resp.body)
    )
  }
  getProductTag(slug): Observable<any>{
    return this.api.get<{data: any}>(`v1/product-tag/${slug}`).pipe(      
      map((resp) => resp.data)
    );
  }
  getProductTagList(param): Observable<any>{
    return this.api.postApi('v1/product-tag/product-list', param).pipe(
      map((resp) => resp.body)
    )
  }
}
