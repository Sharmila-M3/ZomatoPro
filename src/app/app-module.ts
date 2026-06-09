import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Veg } from './veg/veg';
import { Nonveg } from './nonveg/nonveg';
import { Beverages } from './beverages/beverages';
import { Login } from './login/login';
import { Register } from './register/register';

@NgModule({
  declarations: [App, Home, Veg, Nonveg, Beverages, Login, Register],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
