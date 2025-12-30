import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { ServicesComponent } from './services/services.component';
import { StringInterpolationComponent } from './string-interpolation/string-interpolation.component';
import { ExonDirectivesComponent } from './exon-directives/exon-directives.component';
import { PipesExampleComponent } from './pipes-example/pipes-example.component';
import { ValidationComponent } from './validation/validation.component';
import { ObservaleExComponent } from './observale-ex/observale-ex.component';
import { InsertproductsComponent } from './insertproducts/insertproducts.component';
import { GetProductsComponent } from './get-products/get-products.component';
import { EditproductsComponent } from './editproducts/editproducts.component';

const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:'aboutus',component:AboutusComponent},
  {path:'services',component:ServicesComponent},
  {path:'stringinterpolation',component:StringInterpolationComponent},
  {path:'directive',component:ExonDirectivesComponent}, 
  {path:'Pipes_Ex',component:PipesExampleComponent}, 
  {path:'Validations',component:ValidationComponent}, 
  {path:'Observable',component:ObservaleExComponent}, 
  {path:'InsertProducts',component:InsertproductsComponent},
  {path:'getproducts',component:GetProductsComponent},
  {path:'editproducts/:id', component: EditproductsComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
