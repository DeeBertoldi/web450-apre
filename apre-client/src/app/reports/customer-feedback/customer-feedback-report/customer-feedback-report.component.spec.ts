/**
 * Week 4 Major Task M-105
 * File: customer-feedback-report.component.spec.ts
 * Description: Unit tests for the Customer Feedback Report Angular component.
 *
 * These tests verify that the component is created, fetches customer feedback
 * data from the M-105 API endpoint, and handles an empty API response.
 */

import { Component, Input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CustomerFeedbackReportComponent } from './customer-feedback-report.component';
import { environment } from '../../../../environments/environment';
import { TableComponent } from '../../../shared/table/table.component';

@Component({
  selector: 'app-table',
  standalone: true,
  template: ''
})
class MockTableComponent {
  @Input() title!: string;
  @Input() data!: any[];
  @Input() headers!: string[];
  @Input() sortableColumns!: string[];
  @Input() headerBackground!: string;
}

describe('CustomerFeedbackReportComponent', () => {
  let component: CustomerFeedbackReportComponent;
  let fixture: ComponentFixture<CustomerFeedbackReportComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CustomerFeedbackReportComponent,
        HttpClientTestingModule
      ]
    })
    .overrideComponent(CustomerFeedbackReportComponent, {
      remove: {
        imports: [TableComponent]
      },
      add: {
        imports: [MockTableComponent]
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerFeedbackReportComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // Week 4 Major Task M-105:
  // Test that the Customer Feedback Report component is created.
  it('should create', () => {
    const req = httpMock.expectOne(`${environment.apiBaseUrl}/reports/customer-feedback`);
    req.flush([]);

    expect(component).toBeTruthy();
  });

  // Week 4 Major Task M-105:
  // Test that customer feedback data is fetched from the API and formatted for the table.
  it('should fetch customer feedback data from the API', () => {
    const mockCustomerFeedback = [
      {
        date: '2023-08-15T00:00:00.000Z',
        channel: 'Online',
        rating: 4,
        feedbackType: 'Positive',
        performanceMetrics: 85
      },
      {
        date: '2023-08-16T00:00:00.000Z',
        channel: 'Retail',
        rating: 5,
        feedbackType: 'Positive',
        performanceMetrics: 90
      }
    ];

    const req = httpMock.expectOne(`${environment.apiBaseUrl}/reports/customer-feedback`);
    expect(req.request.method).toBe('GET');

    req.flush(mockCustomerFeedback);

    expect(component.customerFeedbackData).toEqual([
      {
        Date: '2023-08-15',
        Channel: 'Online',
        Rating: 4,
        'Feedback Type': 'Positive',
        'Performance Metrics': 85
      },
      {
        Date: '2023-08-16',
        Channel: 'Retail',
        Rating: 5,
        'Feedback Type': 'Positive',
        'Performance Metrics': 90
      }
    ]);
  });

  // Week 4 Major Task M-105:
  // Test that the component handles an empty customer feedback response.
  it('should handle an empty customer feedback response', () => {
    const req = httpMock.expectOne(`${environment.apiBaseUrl}/reports/customer-feedback`);
    req.flush([]);

    expect(component.customerFeedbackData).toEqual([]);
    expect(component.errorMessage).toBe('');
  });
});