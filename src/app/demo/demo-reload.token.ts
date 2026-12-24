import {InjectionToken} from '@angular/core';

/**
 * Reloads the page after demo mode is switched on or off. Kept in its own file
 * so the demo mode banner can use it without pulling the lazy demo controls
 * page into the main bundle.
 */
export const DEMO_RELOAD: InjectionToken<() => void> = new InjectionToken('DEMO_RELOAD', {
  providedIn: 'root',
  factory: () => () => globalThis.location?.reload(),
});
