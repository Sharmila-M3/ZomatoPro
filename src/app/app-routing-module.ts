import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home} from './home/home';
import { Veg} from './veg/veg';
import { Nonveg} from './nonveg/nonveg';
import { Beverages} from './beverages/beverages';
import { Login} from './login/login';
import { Register } from './register/register';

const routes: Routes = [
  { path: '', component: Home},
  { path: 'veg', component: Veg},
  { path: 'nonveg', component: Nonveg},
  { path: 'beverages', component: Beverages},
  { path: 'login', component: Login},
  { path: 'register', component: Register},
  { path: 'login', component: Login}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}