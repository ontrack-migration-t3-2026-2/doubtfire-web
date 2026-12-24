import {Provider} from '@angular/core';
import {DemoData} from 'src/app/common/demo-mode/demo-data';
import {DemoModeState} from 'src/app/common/demo-mode/demo-mode-state';
import {DemoModeStore} from './demo-mode.store';
import {FixtureDemoData} from './fixture-demo-data';

/**
 * Connects core code to the real demo tools. Used by DemoToolsModule, and by
 * tests that exercise demo mode.
 */
export const DEMO_TOOLS_PROVIDERS: Provider[] = [
  {provide: DemoModeState, useExisting: DemoModeStore},
  {provide: DemoData, useClass: FixtureDemoData},
];
