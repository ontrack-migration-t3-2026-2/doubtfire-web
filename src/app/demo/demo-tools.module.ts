import {CommonModule} from '@angular/common';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {NgModule} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {RouterModule} from '@angular/router';
import {DemoDataMaskInterceptor} from './demo-data-mask.interceptor';
import {DemoModeBannerComponent} from './demo-mode-banner/demo-mode-banner.component';

/**
 * Demo tooling that the whole app needs: the demo mode banner and the data
 * masking interceptor. The demo controls page is lazy loaded separately
 * (see DemoControlsModule).
 */
@NgModule({
  declarations: [DemoModeBannerComponent],
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule],
  exports: [DemoModeBannerComponent],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: DemoDataMaskInterceptor,
      multi: true,
    },
  ],
})
export class DemoToolsModule {}
