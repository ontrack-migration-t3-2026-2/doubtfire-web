import {CommonModule} from '@angular/common';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {NgModule} from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {RouterModule} from '@angular/router';
import {DemoDataMaskInterceptor} from './demo-data-mask.interceptor';
import {DemoModeBannerComponent} from './demo-mode-banner/demo-mode-banner.component';
import {DEMO_TOOLS_PROVIDERS} from './demo-tools.providers';

/**
 * Demo tooling that the whole app needs: the demo mode banner, the data
 * masking interceptor, and the real demo mode state and fixtures behind the
 * core DemoModeState and DemoData contracts. The demo controls page is lazy loaded separately
 * (see DemoControlsModule).
 */
@NgModule({
  declarations: [DemoModeBannerComponent],
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule],
  exports: [DemoModeBannerComponent],
  providers: [
    ...DEMO_TOOLS_PROVIDERS,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: DemoDataMaskInterceptor,
      multi: true,
    },
  ],
})
export class DemoToolsModule {}
