import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Metric, Alert } from '../models/metrics.model';

@Injectable({
  providedIn: 'root'
})
export class MetricsService {

  private mockMetrics: Metric[] = [
    {
      id: 'M001', name: 'Active Accounts', value: 2847593,
      unit: 'accounts', trend: 'up', changePercent: 2.3, icon: 'people'
    },
    {
      id: 'M002', name: 'Daily Transactions', value: 1243876,
      unit: 'transactions', trend: 'up', changePercent: 5.1, icon: 'receipt_long'
    },
    {
      id: 'M003', name: 'System Uptime', value: 99.97,
      unit: '%', trend: 'stable', changePercent: 0.01, icon: 'cloud_done'
    },
    {
      id: 'M004', name: 'Avg Response Time', value: 142,
      unit: 'ms', trend: 'down', changePercent: -8.2, icon: 'speed'
    },
    {
      id: 'M005', name: 'Failed Transactions', value: 127,
      unit: 'transactions', trend: 'down', changePercent: -12.5, icon: 'error_outline'
    },
    {
      id: 'M006', name: 'New Enrollments', value: 3421,
      unit: 'today', trend: 'up', changePercent: 15.3, icon: 'person_add'
    }
  ];

  private mockAlerts: Alert[] = [
    {
      id: 'A001', severity: 'critical', message: 'Payment gateway latency exceeding 500ms threshold',
      timestamp: new Date('2024-01-15T14:30:00'), source: 'Payment Service', acknowledged: false
    },
    {
      id: 'A002', severity: 'warning', message: 'Database connection pool at 85% capacity',
      timestamp: new Date('2024-01-15T13:45:00'), source: 'Database Monitor', acknowledged: false
    },
    {
      id: 'A003', severity: 'info', message: 'Scheduled maintenance window begins at 02:00 EST',
      timestamp: new Date('2024-01-15T12:00:00'), source: 'Ops Team', acknowledged: true
    },
    {
      id: 'A004', severity: 'warning', message: 'Elevated fraud detection rate in Southeast region',
      timestamp: new Date('2024-01-15T11:20:00'), source: 'Fraud Detection', acknowledged: false
    },
    {
      id: 'A005', severity: 'info', message: 'Mobile app v4.2.1 deployment completed successfully',
      timestamp: new Date('2024-01-15T10:00:00'), source: 'Deployment Pipeline', acknowledged: true
    }
  ];

  getMetrics(): Observable<Metric[]> {
    return of(this.mockMetrics).pipe(delay(300));
  }

  getAlerts(): Observable<Alert[]> {
    return of(this.mockAlerts).pipe(delay(200));
  }

  getMetricsByDateRange(start: Date, end: Date): Observable<Metric[]> {
    return of(this.mockMetrics).pipe(delay(300));
  }
}
