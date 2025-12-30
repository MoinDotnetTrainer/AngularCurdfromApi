import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiServiceService, MyProducts } from '../api-service.service';
import { FormBuilder, FormGroup,  Validators } from '@angular/forms';


@Component({
  selector: 'app-editproducts',
  standalone: false,
  templateUrl: './editproducts.component.html',
  styleUrl: './editproducts.component.css'
})
export class EditproductsComponent {
    productForm: FormGroup;
 id!: number;
 myobj: MyProducts[] = [];
 error:any;
    constructor(
      private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private service: ApiServiceService
  ) {  

     this.productForm = this.fb.group({
      id:[''],
      name: ['', Validators.required],
      qty: [1, Validators.required],
      price: [1, Validators.required]
    });
  }


ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getProductById(this.id).subscribe({
     next: (product) => {
      // alert('API data: ' + JSON.stringify(product)); // ✅ Pop-up to check
     this.productForm.patchValue({
      id:product.id,
      name: product.name,
      qty: product.qty,
      price: product.price
    });
  //alert('Form Value After Patch:\n' + JSON.stringify(this.productForm.value));
    },
      error: (err) => console.error(err)
    });
  }

onSubmit(){
if (this.productForm.invalid) return;

    this.service.updateProduct(this.id, this.productForm.value).subscribe({
      next: () => {
     //   console.log(this.id+this.productForm.value);
      //  console.log(this.productForm.getRawValue());
    //alert(this.productForm.value); // ✅ Show alert
   this.router.navigate(['/getproducts']); // Then navigate
  },
      error: (err) => console.error(err)
    });




}


}
