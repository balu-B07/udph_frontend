import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { PluginsModule } from '../plugins/plugins.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    DashboardComponent
  ],
  imports: [
    CommonModule,DashboardRoutingModule,PluginsModule, ReactiveFormsModule,
        FormsModule
  ]
})
export class DashboardModule { }
