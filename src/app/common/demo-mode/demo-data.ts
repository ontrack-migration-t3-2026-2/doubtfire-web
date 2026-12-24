import {Injectable} from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {PeerProgressState} from 'src/app/api/models/peer-progress';
import {PeerProgressIndicator} from 'src/app/api/models/peer-progress-indicator';
import {PeerProgressUnitSummary} from 'src/app/api/models/peer-progress-unit-summary';
import {UnitHubFeed} from 'src/app/unit-hub/unit-hub.models';

export type DemoPeerProgressState =
  | 'normal'
  | 'zero'
  | 'suppressed'
  | 'unavailable'
  | 'stale'
  | 'disabled';

export interface DemoPeerMedianProfile {
  state: PeerProgressState;
  weeklyRemaining: readonly number[];
}

/**
 * Synthetic data that core code shows while demo mode is on.
 *
 * Core code asks this contract for demo data instead of importing fixtures, so
 * the fixtures stay in the demo folder and out of production bundles. Callers
 * only use it while DemoModeState says demo mode is on (or, for the masked
 * indicator, while it says API data must be hidden). The default has no demo
 * data at all; DemoToolsModule replaces it with the fixtures.
 */
@Injectable({providedIn: 'root', useFactory: () => new NoDemoData()})
export abstract class DemoData {
  abstract unitHubFeed(now: Date): Observable<UnitHubFeed>;
  abstract peerMedianProfile(): DemoPeerMedianProfile;
  abstract maskedPeerProgressIndicator(taskDefinitionId: number): PeerProgressIndicator;
  abstract peerProgressUnitSummary(
    unitId: number,
    targetGrade: number,
    studentPercentage: number | null,
    state: DemoPeerProgressState,
  ): Observable<PeerProgressUnitSummary>;
}

const NO_DEMO_DATA = 'Demo data is not available in this build.';

/** The default: fails closed, so real pages never show synthetic data. */
export class NoDemoData extends DemoData {
  unitHubFeed(): Observable<UnitHubFeed> {
    return throwError(() => new Error(NO_DEMO_DATA));
  }

  peerMedianProfile(): DemoPeerMedianProfile {
    return {state: 'disabled', weeklyRemaining: []};
  }

  maskedPeerProgressIndicator(): PeerProgressIndicator {
    throw new Error(NO_DEMO_DATA);
  }

  peerProgressUnitSummary(): Observable<PeerProgressUnitSummary> {
    return throwError(() => new Error(NO_DEMO_DATA));
  }
}
