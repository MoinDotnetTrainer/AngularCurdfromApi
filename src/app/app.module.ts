import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { ServicesComponent } from './services/services.component';
import { StringInterpolationComponent } from './string-interpolation/string-interpolation.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ExonDirectivesComponent } from './exon-directives/exon-directives.component';
import { PipesExampleComponent } from './pipes-example/pipes-example.component';
import { ValidationComponent } from './validation/validation.component';
import { ObservaleExComponent } from './observale-ex/observale-ex.component';
import { InsertproductsComponent } from './insertproducts/insertproducts.component';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { GetProductsComponent } from './get-products/get-products.component';
import { EditproductsComponent } from './editproducts/editproducts.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutusComponent,
    ServicesComponent,
    StringInterpolationComponent,
    ExonDirectivesComponent,
    PipesExampleComponent,
    ValidationComponent,
    ObservaleExComponent,
    InsertproductsComponent,
    GetProductsComponent,
    EditproductsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
