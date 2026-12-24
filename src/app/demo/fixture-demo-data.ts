import {Injectable} from '@angular/core';
import {Observable, of} from 'rxjs';
import {PeerProgressIndicator} from 'src/app/api/models/peer-progress-indicator';
import {PeerProgressUnitSummary} from 'src/app/api/models/peer-progress-unit-summary';
import {
  DemoData,
  DemoPeerMedianProfile,
  DemoPeerProgressState,
} from 'src/app/common/demo-mode/demo-data';
import {UnitHubFeed} from 'src/app/unit-hub/unit-hub.models';
import {DemoMeetingLinksStore} from './demo-meeting-links.store';
import {
  DEMO_PEER_MEDIAN_STATE,
  DEMO_WEEKLY_REMAINING,
  createDemoUnitSummary,
  createMaskedPeerProgressIndicator,
} from './fixtures/peer-progress-demo.fixtures';
import {unitHubDemo} from './fixtures/unit-hub-demo.fixtures';

/** Serves the synthetic demo fixtures to core code. Provided by DemoToolsModule only. */
@Injectable()
export class FixtureDemoData extends DemoData {
  constructor(private meetingLinks: DemoMeetingLinksStore) {
    super();
  }

  unitHubFeed(now: Date): Observable<UnitHubFeed> {
    return of(unitHubDemo(now, this.meetingLinks.links));
  }

  peerMedianProfile(): DemoPeerMedianProfile {
    return {state: DEMO_PEER_MEDIAN_STATE, weeklyRemaining: DEMO_WEEKLY_REMAINING};
  }

  maskedPeerProgressIndicator(taskDefinitionId: number): PeerProgressIndicator {
    return createMaskedPeerProgressIndicator(taskDefinitionId);
  }

  peerProgressUnitSummary(
    unitId: number,
    targetGrade: number,
    studentPercentage: number | null,
    state: DemoPeerProgressState,
  ): Observable<PeerProgressUnitSummary> {
    return of(createDemoUnitSummary(unitId, targetGrade, studentPercentage, state));
  }
}
