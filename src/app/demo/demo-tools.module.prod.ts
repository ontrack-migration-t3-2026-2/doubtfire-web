import {ChangeDetectionStrategy, Component, NgModule} from '@angular/core';

/**
 * Production stand-in for DemoToolsModule (swapped in by angular.json
 * fileReplacements). Demo tools can never be enabled in production, so the
 * banner renders nothing and the demo data masking interceptor is not
 * registered. This keeps that code out of production bundles and out of the
 * request path of every API call.
 */
@Component({
  selector: 'f-demo-mode-banner',
  templateUrl: './demo-mode-banner/demo-mode-banner.prod.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class DemoModeBannerComponent {}

@NgModule({
  declarations: [DemoModeBannerComponent],
  exports: [DemoModeBannerComponent],
})
export class DemoToolsModule {}
