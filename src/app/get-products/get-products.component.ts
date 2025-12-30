import { Component, OnInit } from '@angular/core';
import { ApiServiceService, MyProducts } from '../api-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-get-products',
  standalone: false,
  templateUrl: './get-products.component.html',
  styleUrl: './get-products.component.css'
})
export class GetProductsComponent implements OnInit{
myobj: MyProducts[] = [];
  loading = true;
  error = '';

  constructor(private productService: ApiServiceService,private router:Router) {}


  ngOnInit(): void {
    this.loadProducts();
  }


    loadProducts() {
   this.productService.Getproducts().subscribe({
    next: (data) => {
      console.log('Data received:', data);
  
      this.myobj = data;  // assign data here
      this.loading = false;
    },
    error: (err) => {
      console.error('No Data', err);
      this.error = 'Failed to load products';
      this.loading = false;
    }
  });
  }




deleteProduct(id: number) {
    if(confirm("Are you sure you want to delete this product?")) {
      this.productService.deleteProduct(id).subscribe({
        next: () => this.loadProducts(),
        error: (err) => console.error(err)
      });
    }
  }

 editProduct(id: number) {
    this.router.navigate(['/editproducts', id]);
  }

}