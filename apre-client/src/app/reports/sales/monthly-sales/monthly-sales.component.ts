import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { TableComponent } from '../../../shared/table/table.component';

@Component({
  selector: 'app-monthly-sales',
  standalone: true,
  imports: [TableComponent],
  template: `
    <h1>Monthly Sales</h1>

    <div class="monthly-sales-container">
      @if (monthlySalesData.length > 0) {
        <div class="card table-card">
          <app-table
            [title]="'Monthly Sales'"
            [data]="monthlySalesData"
            [headers]="['Month', 'Total Sales']"
            [sortableColumns]="['Month', 'Total Sales']"
            [headerBackground]="'secondary'">
          </app-table>
        </div>
      }
    </div>
  `,
  styles: `
    .monthly-sales-container {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .table-card {
      width: 50%;
      margin: 20px 0;
      padding: 10px;
    }

    app-table {
      padding: 50px;
    }
  `
})
export class MonthlySalesComponent {
  monthlySalesData: any[] = [];

  constructor(private http: HttpClient) {
    this.http.get(`${environment.apiBaseUrl}/reports/sales/monthly-sales`).subscribe({
      next: (data: any) => {
        // Week 2 Major Task M-064: Format monthly sales API data for the APRE TableComponent.
        this.monthlySalesData = data.map((sale: any) => ({
          Month: sale.month,
          'Total Sales': sale.totalSales
        }));
      },
      error: (err) => {
        console.error('Error fetching monthly sales data:', err);
      }
    });
  }
}