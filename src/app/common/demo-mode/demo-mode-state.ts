import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';

/**
 * What core code may know about demo mode.
 *
 * Core services and components depend on this contract, never on the demo
 * folder. By default demo mode is off and cannot be turned on. Only
 * DemoToolsModule (development builds with demo tools enabled) replaces it
 * with the real DemoModeStore, so production builds always get this default.
 */
@Injectable({providedIn: 'root', useFactory: () => new DisabledDemoModeState()})
export abstract class DemoModeState {
  /** True only when demo tools are built into this app. */
  abstract readonly available: boolean;
  /** True only while a user has turned demo mode on. */
  abstract readonly enabled: boolean;
  abstract readonly enabled$: Observable<boolean>;
  /** True when API data must be hidden because demo tools exist but are off. */
  abstract readonly shouldMaskApiData: boolean;
  /** Turns demo mode off and forgets any demo-only browser data. */
  abstract reset(): void;
}

/** The default: demo mode is unavailable, off, and never masks API data. */
export class DisabledDemoModeState extends DemoModeState {
  readonly available = false;
  readonly enabled = false;
  readonly enabled$ = of(false);
  readonly shouldMaskApiData = false;

  reset(): void {
    // Nothing to forget: demo mode was never available.
  }
}
