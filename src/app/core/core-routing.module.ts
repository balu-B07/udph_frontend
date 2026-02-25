import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AuthGuard } from '../guards/auth.guard';


const routes: Routes = [
  // {
  //   path: 'user/:id',
  //   component: MSOLoginAsLCOComponent,
  // },
  // {
  //   path: 'userdistributor/:id',
  //   component: MSOLoginAsDistributorComponent,
  // },

  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadChildren: () => import('src/app/dashboard/dashboard.module').then(m => m.DashboardModule),
    data: {
      title: 'lco'
    }
  },

   {
    path: 'orders',
    loadChildren: () => import('src/app/orders/orders.module').then(m => m.OrdersModule),
    data: {
      title: 'Orders'
    }
  },

 

  {
    path: 'login',
    loadChildren: () => import('src/app/authentication/authentication.module').then(m => m.AuthenticationModule),
    data: {
      title: 'Login'
    }
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  // { path: '**', component: NotFoundComponent }
  // { path: '**', loadChildren: () => import('src/app/not-found/not-found.module').then(m => m.NotFoundModule) },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class CoreRoutingModule { }
