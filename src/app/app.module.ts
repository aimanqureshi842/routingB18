import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { UserDashboardComponent } from './shared/component/user-dashboard/user-dashboard.component';
import { ProductDashboardComponent } from './shared/component/product-dashboard/product-dashboard.component';
import { FairsDashboardComponent } from './shared/component/fairs-dashboard/fairs-dashboard.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { DashboardComponent } from './shared/component/dashboard/dashboard.component';
import { UserComponent } from './shared/component/user-dashboard/user/user.component';
import { UserFormComponent } from './shared/component/user-dashboard/user-form/user-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './shared/module/material/material.module';
import { AppRoutingModule } from './shared/module/app-routing.module';
import { GetConfirmComponentComponent } from './shared/component/get-confirm-component/get-confirm-component.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    UserDashboardComponent,
    ProductDashboardComponent,
    FairsDashboardComponent,
    NavbarComponent,
    DashboardComponent,
    UserComponent,
    UserFormComponent,
    GetConfirmComponentComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
