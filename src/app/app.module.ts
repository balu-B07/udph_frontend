import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { APP_INITIALIZER } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from './core/core.module';
import { ConfigService } from './services/config.service';
import { HttpwrapperService } from './services/httpwrapper.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { PluginsModule } from './plugins/plugins.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatInputModule } from '@angular/material/input';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NgxDaterangepickerMd } from 'ngx-daterangepicker-material';

export const configFactory = (configService: ConfigService) => {
  return () => configService.loadConfig();
}

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    HttpClientModule, PluginsModule, BrowserAnimationsModule, MatInputModule,MatExpansionModule,MatFormFieldModule,
      NgxDaterangepickerMd.forRoot()
  ],
  providers: [{
    provide: APP_INITIALIZER,
    useFactory: configFactory,
    deps: [ConfigService],
    multi: true
  },
    HttpwrapperService],
  bootstrap: [AppComponent]
})
export class AppModule { }
