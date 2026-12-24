import {describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {Route, Router, UrlTree, provideRouter} from '@angular/router';
import {routes} from '../app.routes';
import {DemoModeStore} from './demo-mode.store';
import {demoToolsMatchGuard} from './demo-tools.guard';

const runGuard = (available: boolean) => {
  TestBed.configureTestingModule({
    providers: [provideRouter([]), {provide: DemoModeStore, useValue: {available}}],
  });
  return TestBed.runInInjectionContext(() => demoToolsMatchGuard({} as Route, [], {} as never));
};

describe('demo tools route', () => {
  it('lazy loads the demo controls page behind canMatch', () => {
    const route = routes.find((r) => r.path === 'demo-controls');

    expect(route?.component).toBeUndefined();
    expect(route?.loadChildren).toBeTypeOf('function');
    expect(route?.canMatch).toContain(demoToolsMatchGuard);
  });

  it('matches when demo tools are available', () => {
    expect(runGuard(true)).toBe(true);
  });

  it('sends people home when demo tools are unavailable, without loading the page', () => {
    const result = runGuard(false);

    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/home');
  });
});
