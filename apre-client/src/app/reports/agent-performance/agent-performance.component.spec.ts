import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { AgentPerformanceComponent } from './agent-performance.component';
import { environment } from '../../../environments/environment';

describe('AgentPerformanceComponent', () => {
  let component: AgentPerformanceComponent;
  let httpMock: HttpTestingController;
  let httpClient: HttpClient;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });

    httpMock = TestBed.inject(HttpTestingController);
    httpClient = TestBed.inject(HttpClient);

    // Week 3 Major Task M-084:
    // Create the component class directly so the test focuses on the API call
    // and data formatting without rendering the full table template.
    component = new AgentPerformanceComponent(httpClient);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    const req = httpMock.expectOne(`${environment.apiBaseUrl}/reports/agent-performance`);
    req.flush([]);

    expect(component).toBeTruthy();
  });

  it('should call the agent performance API', () => {
    const req = httpMock.expectOne(`${environment.apiBaseUrl}/reports/agent-performance`);

    expect(req.request.method).toBe('GET');

    req.flush([]);
  });

  it('should store formatted agent performance data', () => {
    const req = httpMock.expectOne(`${environment.apiBaseUrl}/reports/agent-performance`);

    req.flush([
      {
        agentId: 1001,
        name: 'Agent A',
        averagePerformance: 87.5
      }
    ]);

    expect(component.agentPerformanceData).toEqual([
      {
        'Agent ID': 1001,
        'Agent Name': 'Agent A',
        'Average Performance': 87.5
      }
    ]);
  });
});