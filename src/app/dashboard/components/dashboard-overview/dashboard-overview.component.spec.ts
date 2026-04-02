import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatChipsModule } from '@angular/material/chips';
import { DashboardOverviewComponent } from './dashboard-overview.component';
import { MetricsCardComponent } from '../metrics-card/metrics-card.component';
import { AlertsListComponent } from '../alerts-list/alerts-list.component';

describe('DashboardOverviewComponent', () => {
  let component: DashboardOverviewComponent;
  let fixture: ComponentFixture<DashboardOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashboardOverviewComponent, MetricsCardComponent, AlertsListComponent],
      imports: [
        ReactiveFormsModule,
        NoopAnimationsModule,
        MatCardModule, MatIconModule, MatButtonModule, MatListModule,
        MatFormFieldModule, MatInputModule, MatDatepickerModule,
        MatNativeDateModule, MatChipsModule
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a date range form', () => {
    expect(component.dateRangeForm).toBeTruthy();
    expect(component.dateRangeForm.get('startDate')).toBeTruthy();
    expect(component.dateRangeForm.get('endDate')).toBeTruthy();
  });
});
