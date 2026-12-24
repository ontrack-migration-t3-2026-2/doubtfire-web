import {CommonModule} from '@angular/common';
import {NgModule} from '@angular/core';
import {ReactiveFormsModule} from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import {RouterModule} from '@angular/router';
import {TeamsMeetingComposerComponent} from '../../unit-hub/teams-meeting-composer.component';
import {DemoControlsComponent} from './demo-controls.component';

/**
 * The demo controls page, loaded only when someone opens /demo-controls.
 * Keeping it out of DemoToolsModule means production builds don't load the
 * page, its fixtures or the Teams meeting composer up front.
 */
@NgModule({
  declarations: [DemoControlsComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TeamsMeetingComposerComponent,
    RouterModule.forChild([{path: '', component: DemoControlsComponent}]),
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSlideToggleModule,
  ],
})
export class DemoControlsModule {}
