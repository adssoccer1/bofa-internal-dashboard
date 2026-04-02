import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';

import { DashboardOverviewComponent } from './components/dashboard-overview/dashboard-overview.component';
import { MetricsCardComponent } from './components/metrics-card/metrics-card.component';
import { AlertsListComponent } from './components/alerts-list/alerts-list.component';

const routes: Routes = [
  { path: '', component: DashboardOverviewComponent }
];

@NgModule({
  declarations: [
    DashboardOverviewComponent,
    MetricsCardComponent,
    AlertsListComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatChipsModule,
    RouterModule.forChild(routes)
  ]
})
export class DashboardModule { }
