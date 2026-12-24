import {describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {DemoData} from 'src/app/common/demo-mode/demo-data';
import {DemoModeState} from 'src/app/common/demo-mode/demo-mode-state';
import {DEMO_TOOLS_AVAILABLE, DemoModeStore} from './demo-mode.store';
import {DEMO_TOOLS_PROVIDERS} from './demo-tools.providers';
import {FixtureDemoData} from './fixture-demo-data';

describe('DEMO_TOOLS_PROVIDERS', () => {
  it('backs the core contracts with the real demo store and fixtures', () => {
    TestBed.configureTestingModule({
      providers: [{provide: DEMO_TOOLS_AVAILABLE, useValue: true}, ...DEMO_TOOLS_PROVIDERS],
    });

    const store = TestBed.inject(DemoModeStore);
    expect(TestBed.inject(DemoModeState)).toBe(store);
    expect(TestBed.inject(DemoData)).toBeInstanceOf(FixtureDemoData);

    store.setEnabled(true);
    expect(TestBed.inject(DemoModeState).enabled).toBe(true);
    store.reset();
  });
});
