/**
 * Week 4 Major Task M-105
 * File: customer-feedback-report.component.ts
 * Description: Angular report component for displaying customer feedback data in a table.
 *
 * This component calls the M-105 customer feedback API endpoint and formats the response
 * for the shared APRE TableComponent.
 */

import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { TableComponent } from '../../../shared/table/table.component';

@Component({
  selector: 'app-customer-feedback-report',
  standalone: true,
  imports: [TableComponent],
  template: `
    <h1>Customer Feedback Report</h1>

    <div class="customer-feedback-container">
      @if (errorMessage) {
        <div class="message message--error">{{ errorMessage }}</div>
      }

      @if (customerFeedbackData.length > 0) {
        <div class="card table-card">
          <app-table
            [title]="'Customer Feedback Report'"
            [data]="customerFeedbackData"
            [headers]="['Date', 'Channel', 'Rating', 'Feedback Type', 'Performance Metrics']"
            [sortableColumns]="['Date', 'Channel', 'Rating', 'Feedback Type', 'Performance Metrics']"
            [headerBackground]="'secondary'">
          </app-table>
        </div>
      }
    </div>
  `,
  styles: `
    .customer-feedback-container {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .table-card {
      width: 75%;
      margin: 20px 0;
      padding: 10px;
    }

    app-table {
      padding: 50px;
    }
  `
})
export class CustomerFeedbackReportComponent {
  customerFeedbackData: any[] = [];
  errorMessage: string = '';

  constructor(private http: HttpClient) {
    this.loadCustomerFeedback();
  }

  /**
   * Week 4 Major Task M-105:
   * Calls the customer feedback API endpoint and maps the server response
   * into user-friendly table column names for the shared TableComponent.
   */
  loadCustomerFeedback() {
    this.http.get(`${environment.apiBaseUrl}/reports/customer-feedback`).subscribe({
      next: (data: any) => {
        this.customerFeedbackData = data.map((feedback: any) => ({
          Date: this.formatDate(feedback.date),
          Channel: feedback.channel,
          Rating: feedback.rating,
          'Feedback Type': feedback.feedbackType,
          'Performance Metrics': feedback.performanceMetrics
        }));

        this.errorMessage = '';
      },
      error: (err) => {
        console.error('Error fetching customer feedback data:', err);
        this.errorMessage = 'Unable to load customer feedback data.';
      }
    });
  }

  /**
   * Week 4 Major Task M-105:
   * Formats the API date value so the table displays a cleaner date.
   */
  formatDate(date: string) {
    return date ? date.split('T')[0] : '';
  }
}