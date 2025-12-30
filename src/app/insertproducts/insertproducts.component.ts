import { Component } from '@angular/core';
import { ApiServiceService, MyProducts } from '../api-service.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-insertproducts',
  standalone: false,
  templateUrl: './insertproducts.component.html',
  styleUrl: './insertproducts.component.css'
})
export class InsertproductsComponent {

   myvalues :MyProducts ={id:0,name:'',qty:0,price:0};
   mymsg:any;



  constructor(private productService: ApiServiceService,private router: Router) { 
  }


onSubmit(){
 
   this.productService.CreateProducts(this.myvalues).subscribe({
next: (data) => {
      console.log('Data received:', data);
       //alert('Working');
       this.router.navigate(['/getproducts']);
    },
    error: (err) => {
      console.error('No Data', err);
      this.mymsg = 'Failed to load products';
    }
  });
}}