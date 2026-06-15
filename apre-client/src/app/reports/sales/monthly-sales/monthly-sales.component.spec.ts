import { Component, Input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { MonthlySalesComponent } from './monthly-sales.component';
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

describe('MonthlySalesComponent', () => {
  let component: MonthlySalesComponent;
  let fixture: ComponentFixture<MonthlySalesComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        MonthlySalesComponent,
        HttpClientTestingModule
      ]
    })
    .overrideComponent(MonthlySalesComponent, {
      remove: {
        imports: [TableComponent]
      },
      add: {
        imports: [MockTableComponent]
      }
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthlySalesComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // Week 2 Major Task M-064: Test that the Monthly Sales component is created.
  it('should create', () => {
    const req = httpMock.expectOne(`${environment.apiBaseUrl}/reports/sales/monthly-sales`);
    req.flush([]);

    expect(component).toBeTruthy();
  });

  // Week 2 Major Task M-064: Test that monthly sales data is fetched from the API.
  it('should fetch monthly sales data from the API', () => {
    const mockMonthlySales = [
      { month: 'January', totalSales: 1000 },
      { month: 'February', totalSales: 1500 },
      { month: 'March', totalSales: 2000 }
    ];

    const req = httpMock.expectOne(`${environment.apiBaseUrl}/reports/sales/monthly-sales`);
    expect(req.request.method).toBe('GET');

    req.flush(mockMonthlySales);

    expect(component.monthlySalesData).toEqual([
      { Month: 'January', 'Total Sales': 1000 },
      { Month: 'February', 'Total Sales': 1500 },
      { Month: 'March', 'Total Sales': 2000 }
    ]);
  });

  // Week 2 Major Task M-064: Test that empty monthly sales results are handled.
  it('should handle an empty monthly sales response', () => {
    const req = httpMock.expectOne(`${environment.apiBaseUrl}/reports/sales/monthly-sales`);
    req.flush([]);

    expect(component.monthlySalesData).toEqual([]);
  });
});
