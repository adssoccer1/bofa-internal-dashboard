import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { MetricsService } from '../../../services/metrics.service';
import { Metric, Alert } from '../../../models/metrics.model';

@Component({
  selector: 'app-dashboard-overview',
  templateUrl: './dashboard-overview.component.html',
  styleUrls: ['./dashboard-overview.component.scss']
})
export class DashboardOverviewComponent implements OnInit {
  metrics: Metric[] = [];
  alerts: Alert[] = [];
  isLoading = true;

  dateRangeForm = new UntypedFormGroup({
    startDate: new UntypedFormControl(null),
    endDate: new UntypedFormControl(null)
  });

  constructor(private metricsService: MetricsService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;
    this.metricsService.getMetrics().subscribe(metrics => {
      this.metrics = metrics;
      this.isLoading = false;
    });
    this.metricsService.getAlerts().subscribe(alerts => {
      this.alerts = alerts;
    });
  }

  applyDateFilter(): void {
    const { startDate, endDate } = this.dateRangeForm.value;
    if (startDate && endDate) {
      this.metricsService.getMetricsByDateRange(startDate, endDate).subscribe(metrics => {
        this.metrics = metrics;
      });
    }
  }
}
