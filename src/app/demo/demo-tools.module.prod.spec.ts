import {describe, expect, it} from 'vitest';
import {HTTP_INTERCEPTORS} from '@angular/common/http';
import {TestBed} from '@angular/core/testing';
import {DemoModeBannerComponent, DemoToolsModule} from './demo-tools.module.prod';

describe('production DemoToolsModule', () => {
  it('registers no HTTP interceptors', () => {
    TestBed.configureTestingModule({imports: [DemoToolsModule]});

    const interceptors = TestBed.inject(HTTP_INTERCEPTORS, []);
    expect(interceptors).toEqual([]);
  });

  it('renders an empty demo banner', () => {
    TestBed.configureTestingModule({imports: [DemoToolsModule]});
    const fixture = TestBed.createComponent(DemoModeBannerComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent.trim()).toBe('');
  });
});
