import {inject} from '@angular/core';
import {CanActivateFn, CanMatchFn, Router, UrlTree} from '@angular/router';
import {DemoModeStore} from './demo-mode.store';

const allowDemoTools = (): true | UrlTree => {
  const demoMode = inject(DemoModeStore);
  return demoMode.available ? true : inject(Router).createUrlTree(['/home']);
};

export const demoToolsGuard: CanActivateFn = allowDemoTools;

/**
 * Used with canMatch so the lazy demo controls chunk is not even downloaded
 * when demo tools are unavailable (always the case in production builds).
 */
export const demoToolsMatchGuard: CanMatchFn = allowDemoTools;
