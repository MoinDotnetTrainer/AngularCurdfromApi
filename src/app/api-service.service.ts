import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MyProducts{
id:number;
  name:any;
  qty:any;
  price:any
}


@Injectable({
  providedIn: 'root'
})
export class ApiServiceService {

  constructor(private http:HttpClient) { }

  private Inserturl ='https://localhost:7271/api/MyProducts';
  CreateProducts(pro:MyProducts)  :      Observable<MyProducts>{
    return this.http.post<MyProducts>(this.Inserturl,pro);
  }

    private geturl ='https://localhost:7271/api/MyProducts';
  Getproducts():Observable<MyProducts[]>{
    return this.http.get<MyProducts[]>(this.geturl);
  }

  // GET product by ID
  getProductById(id: number): Observable<MyProducts> {
    return this.http.get<MyProducts>(`${this.geturl}/${id}`);
  }

  // PUT update product
  updateProduct(id: number, product: MyProducts): Observable<MyProducts> {
    return this.http.put<MyProducts>(`${this.geturl}/${id}`, product);
  }

  // DELETE product
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.geturl}/${id}`);
  }

}
