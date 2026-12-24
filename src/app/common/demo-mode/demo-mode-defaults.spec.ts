import {describe, expect, it} from 'vitest';
import {TestBed} from '@angular/core/testing';
import {firstValueFrom} from 'rxjs';
import {DemoData, NoDemoData} from './demo-data';
import {DemoModeState, DisabledDemoModeState} from './demo-mode-state';

describe('demo mode defaults (no demo tools provided)', () => {
  it('injects a demo mode that is unavailable, off and never masks API data', async () => {
    TestBed.configureTestingModule({});
    const state = TestBed.inject(DemoModeState);

    expect(state).toBeInstanceOf(DisabledDemoModeState);
    expect(state.available).toBe(false);
    expect(state.enabled).toBe(false);
    expect(state.shouldMaskApiData).toBe(false);
    expect(await firstValueFrom(state.enabled$)).toBe(false);
    expect(() => state.reset()).not.toThrow();
  });

  it('injects demo data that fails closed instead of returning synthetic content', async () => {
    TestBed.configureTestingModule({});
    const data = TestBed.inject(DemoData);

    expect(data).toBeInstanceOf(NoDemoData);
    await expect(firstValueFrom(data.unitHubFeed(new Date()))).rejects.toThrow(/not available/);
    await expect(
      firstValueFrom(data.peerProgressUnitSummary(1, 0, null, 'normal')),
    ).rejects.toThrow(/not available/);
    expect(() => data.maskedPeerProgressIndicator(1)).toThrow(/not available/);
    expect(data.peerMedianProfile()).toEqual({state: 'disabled', weeklyRemaining: []});
  });
});
