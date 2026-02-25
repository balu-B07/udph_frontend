import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastComponent } from './toast/toast.component';
import { DatepickerComponent } from './datepicker/datepicker.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';
import { MultiselectComponent } from './multiselect/multiselect.component';



@NgModule({
  declarations: [
    ToastComponent,
    DatepickerComponent,
    MultiselectComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    NgxDaterangepickerMd,
    ReactiveFormsModule,
  ],
  exports: [
    DatepickerComponent,
    ToastComponent,MultiselectComponent]
})
export class PluginsModule { }
