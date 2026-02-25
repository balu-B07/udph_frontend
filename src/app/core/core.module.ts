import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CorecomponentComponent } from './corecomponent/corecomponent.component';
import { NavModule } from '../nav/nav.module';
import { CoreRoutingModule } from './core-routing.module';



@NgModule({
  declarations: [
    CorecomponentComponent, 
  ],
  imports: [
    CommonModule,NavModule,CoreRoutingModule
  ],
  exports:[CorecomponentComponent]
})
export class CoreModule { }
