/**
 * Author: Professor Krasso - edited by Daniella B.
 * Date: 10 September 2024
 * File: agent-performance.component.ts
 * Description: Agent performance component
 */

import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';
import { TableComponent } from '../../shared/table/table.component';

@Component({
  selector: 'app-agent-performance',
  standalone: true,
  imports: [TableComponent],
  template: `
    <h1>Agent Performance</h1>

    <div class="agent-performance-container">
      <!-- Week 3 Major Task M-084:
           This table displays general agent performance data returned from
           the /reports/agent-performance API endpoint. -->
      @if (agentPerformanceData.length > 0) {
        <div class="card report-card">
          <app-table
            [title]="'Agent Performance'"
            [data]="agentPerformanceData"
            [headers]="['Agent ID', 'Agent Name', 'Average Performance']"
            [sortableColumns]="['Agent ID', 'Agent Name', 'Average Performance']"
            [headerBackground]="'secondary'">
          </app-table>
        </div>
      } @else {
        <p>No agent performance data available.</p>
      }
    </div>
  `,
  styles: `
    .agent-performance-container {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .report-card {
      width: 70%;
      margin: 20px 0;
      padding: 10px;
    }

    app-table {
      padding: 50px;
    }
  `
})
export class AgentPerformanceComponent {
  agentPerformanceData: any[] = [];

  constructor(private http: HttpClient) {
    this.getAgentPerformanceData();
  }

  /**
   * Week 3 Major Task M-084:
   * Calls the agent performance report API and formats the response
   * so the shared TableComponent can display user-friendly column names.
   */
  getAgentPerformanceData() {
    this.http.get(`${environment.apiBaseUrl}/reports/agent-performance`).subscribe({
      next: (data: any) => {
        this.agentPerformanceData = data.map((item: any) => ({
          'Agent ID': item.agentId,
          'Agent Name': item.name,
          'Average Performance': item.averagePerformance
        }));

        console.log('Agent performance data:', this.agentPerformanceData);
      },
      error: (err) => {
        console.error('Error fetching agent performance data:', err);
      }
    });
  }
}