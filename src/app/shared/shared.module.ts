import { AuthService } from './services/auth.service';
import { ShopsService } from './services/shops.service';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from './material.module';
import { ModuleWithProviders, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolbarComponent } from './toolbar/toolbar.component';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { VendorService } from './services/vendor.service';
import { VegetablesService } from './services/vegetables.service';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [],
  exports: [],
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
    RouterModule
  ],
  providers: [ShopsService,
    AuthService,
    VendorService,
    VegetablesService, provideHttpClient(withInterceptorsFromDi())]
})
export class SharedModule {
  static forRoot(): ModuleWithProviders<SharedModule> {
    return {
      ngModule: SharedModule,
      providers: [ShopsService]
    };
  }
}
