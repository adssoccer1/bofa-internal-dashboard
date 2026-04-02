import { Component, Input } from '@angular/core';
import { Metric } from '../../../models/metrics.model';

@Component({
  selector: 'app-metrics-card',
  templateUrl: './metrics-card.component.html',
  styleUrls: ['./metrics-card.component.scss']
})
export class MetricsCardComponent {
  @Input() metric!: Metric;

  getTrendIcon(): string {
    switch (this.metric.trend) {
      case 'up': return 'trending_up';
      case 'down': return 'trending_down';
      default: return 'trending_flat';
    }
  }

  getTrendClass(): string {
    if (this.metric.name === 'Failed Transactions' || this.metric.name === 'Avg Response Time') {
      return this.metric.trend === 'down' ? 'trend-positive' : 'trend-negative';
    }
    return this.metric.trend === 'up' ? 'trend-positive' : this.metric.trend === 'down' ? 'trend-negative' : 'trend-neutral';
  }

  formatValue(): string {
    if (this.metric.value >= 1000000) {
      return (this.metric.value / 1000000).toFixed(1) + 'M';
    }
    if (this.metric.value >= 1000) {
      return (this.metric.value / 1000).toFixed(1) + 'K';
    }
    return this.metric.value.toString();
  }
}
