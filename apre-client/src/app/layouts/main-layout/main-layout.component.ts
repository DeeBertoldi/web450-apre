/**
 * Author: Professor Krasso
 * Modified by: GitHub Copilot
 * Date: 8/8/2024
 * File: main-layout.component.ts
 * Description: Main layout of the MEAN Stack Application
 *
 * Week 4 Major Task M-105:
 * Added a Customer Feedback Report link to the Customer Feedback Reports menu
 * so users can access the new Angular table report from the side navigation.
 */

import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
   <div class="app">
    <nav class="app__side-menu">
      <div class="app__side-menu-header">
        <h2 class="app__side-menu-title">{{ title }}</h2>
      </div>
      <a class="app__side-menu-link" routerLink="/">Dashboard</a>
      <a class="app__side-menu-link" routerLink="/support">Support</a>
      <a class="app__side-menu-link" routerLink="/faq">FAQ</a>

      @if (sessionUser.role === 'admin') {
        <div class="app__side-menu-section" (click)="toggleSection($event, 'userManagement')">
        <div class="app__side-menu-link">User Management</div>
          @if (sections.userManagement) {
            <div class="app__side-menu-sub-links">
              @for (link of userManagement; track link) {
                <a class="app__side-menu-link app__side-menu-sub-link" [routerLink]="link.url">{{ link.name }}</a>
              }
            </div>
          }
        </div>
      }

      <div class="app__side-menu-section" (click)="toggleSection($event, 'salesReports')">
        <div class="app__side-menu-link">Sales Reports</div>
        @if (sections.salesReports) {
          <div class="app__side-menu-sub-links">
            @for (link of salesReports; track link) {
              <a class="app__side-menu-link app__side-menu-sub-link" [routerLink]="link.url">{{ link.name }}</a>
            }
          </div>
        }
      </div>

      <div class="app__side-menu-section" (click)="toggleSection($event, 'agentPerformanceReports')">
        <div class="app__side-menu-link">Agent Performance Reports</div>

        @if (sections.agentPerformanceReports) {
          <div class="app__side-menu-sub-links">
            @for (link of agentPerformanceReports; track link) {
              <a class="app__side-menu-link app__side-menu-sub-link" [routerLink]="link.url">{{ link.name }}</a>
            }
          </div>
        }
      </div>

      <div class="app__side-menu-section" (click)="toggleSection($event, 'customerFeedbackReports')">
        <div class="app__side-menu-link">Customer Feedback Reports</div>

        @if (sections.customerFeedbackReports) {
          <div class="app__side-menu-sub-links">
            @for (link of customerFeedbackReports; track link) {
              <a class="app__side-menu-link app__side-menu-sub-link" [routerLink]="link.url">{{ link.name }}</a>
            }
          </div>
        }
      </div>
    </nav>

    <div class="app__main-content">
      <header class="app__header">
        <div class="app__header-content">
          <div class="app__header-title"></div>
          <div class="app__user-profile" (click)="toggleDropdown()">
            <div class="app__user-avatar">{{ userInitial }}</div>
            <div class="app__user-arrow" [class.up]="dropdownVisible">&#9660;</div>
            <div class="app__user-dropdown" [class.show]="dropdownVisible">
              <span>Welcome {{ sessionUser.username }}!</span>

              <hr class="lighter-hr" />

              @if (sessionUser.role === 'admin') {
                <a class="app__user-dropdown-link" routerLink="/demo">Styling Demo</a>
              }

              <a class="app__user-dropdown-link" (click)="signout();">Sign Out</a>
              <!-- Add more links as needed -->
            </div>
          </div>
        </div>
      </header>
      <main class="app__main">
        <router-outlet></router-outlet>
      </main>
    </div>

    <footer class="app__footer">
      &copy; 2024 Agent Performance Reporting Engine (APRE)
    </footer>
  </div>
  `,
  styles: `
    .app {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .app__side-menu {
      width: 250px;
      background-color: white;
      color: #4e4a4a;
      padding: 0;
      height: 100vh;
      position: fixed;
      border-top-right-radius: 8px;
      border-bottom-right-radius: 8px;
      box-shadow: 4px 0 8px rgba(0, 0, 0, 0.1);
    }

    .app__side-menu-header {
      background-color: #20c997;
      padding: 20px 10px;
      border-bottom: 1px solid #ddd;
    }

    .app__side-menu-title {
      margin: 0;
      color: white;
    }

    .app__side-menu-link {
      display: block;
      padding: 10px 20px;
      color: #4e4a4a;
      text-decoration: none;
      border-bottom: 1px solid #ddd;
    }

    .app__side-menu-link:hover {
      background-color: #f2f5f7;
    }

    .app__side-menu-section {
      cursor: pointer;
    }

    .app__side-menu-sub-links {
      padding-left: 20px;
    }

    .app__side-menu-sub-link {
      padding: 5px 20px;
    }

    .app__side-menu-sub-link:hover {
      background-color: #e9ecef;
    }

    .app__user-arrow {
      font-size: 1em;
      color: #4e4a4a;
      transition: transform 0.3s ease;
    }

    .app__user-arrow.up {
      transform: rotate(180deg);
    }

    .app__main-content {
      margin-left: 250px;
      flex: 1;
      display: flex;
      flex-direction: column;
      background-color: #f2f5f7;
      color: #4e4a4a;
    }

    .app__header {
      background-color: #20c997;
      padding: 10px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .app__header-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
    }

    .app__header-title {
      font-size: 1.5em;
      color: white;
    }

    .app__user-profile {
      position: relative;
      cursor: pointer;
      display: flex;
      align-items: center;
    }

    .app__user-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background-color: #f2f5f7;
      color: #1b5e20;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1em;
      margin-right: 3px;
      border: 2px solid #000;
    }

    .app__user-arrow {
      font-size: 1em;
      color: white;
      transition: transform 0.3s ease;
    }

    .app__user-arrow.up {
      transform: rotate(180deg);
    }

    .app__user-dropdown {
      display: none;
      position: absolute;
      right: 0;
      background-color: white;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      padding: 10px;
      z-index: 1;
      min-width: 150px;
      top: 50px;
      white-space: nowrap;
    }

    .app__user-dropdown.show {
      display: block;
    }

    .app__user-dropdown-link {
      color: black;
      text-decoration: none;
      display: block;
      padding: 5px 10px;
    }

    .app__user-dropdown-link:hover {
      background-color: #f1f1f1;
    }

    .app__main {
      flex: 1;
      padding: 20px;
    }

    .app__footer {
      text-align: center;
      background-color: white;
      color: #4e4a4a;
      padding: 10px;
      margin-top: auto;
      border-top-left-radius: 8px;
      border-top-right-radius: 8px;
      box-shadow: 0 -4px 8px rgba(0, 0, 0, 0.1);
    }

    .lighter-hr {
      border: 0;
      height: 1px;
      background: #e0e0e0;
    }
  `
})
export class MainLayoutComponent {
  title = 'APRE';
  dropdownVisible = false;
  sessionUser: any;
  userInitial: string;

  sections: any = {
    salesReports: false,
    agentPerformanceReports: false,
    customerFeedbackReports: false,
    userManagement: false
  };

  userManagement = [
    { name: 'Users', url: '/user-management/users' },
    { name: 'Create User', url: '/user-management/users/new' },
  ];

  salesReports = [
    { name: 'Sales by Region', url: '/reports/sales/sales-by-region' },
    { name: 'Sales by Region - Tabular', url: '/reports/sales/sales-by-region-tabular' },
    // Week 2 Major Task M-064: Add Monthly Sales report link to the Sales Reports menu.
    { name: 'Monthly Sales', url: '/reports/sales/monthly-sales' },
    // Add more reports as needed
  ];

  agentPerformanceReports = [
    // Week 3 Major Task M-084: Added Agent Performance report link to the Agent Performance Reports menu.
    { name: 'Agent Performance', url: '/reports/agent-performance' },
    { name: 'Call Duration by Date Range', url: '/reports/agent-performance/call-duration-by-date-range' },
    // Add more reports as needed
  ];

  customerFeedbackReports = [
    { name: 'Channel Rating by Month', url: '/reports/customer-feedback/channel-rating-by-month' },
    {
      // Week 4 Major Task M-105:
      // Added Customer Feedback Report link to the Customer Feedback Reports side menu.
      name: 'Customer Feedback Report',
      url: '/reports/customer-feedback/customer-feedback-report'
    }
    // Add more reports as needed
  ];

  constructor(private cookieService: CookieService, private router: Router) {
    this.sessionUser = JSON.parse(this.cookieService.get('sessionUser'));
    this.userInitial = this.sessionUser ? this.sessionUser.username.slice(0, 1) : '';
    this.userInitial = this.userInitial.toUpperCase();
    console.log(this.userInitial)
  }

  toggleDropdown() {
    this.dropdownVisible = !this.dropdownVisible;
  }

  toggleSection(event: MouseEvent, section: string) {
    const target = event.target as HTMLElement;
    if (target.classList.contains('app__side-menu-link') && !target.classList.contains('app__side-menu-sub-link')) {
      this.sections[section] = !this.sections[section];
    }
  }

  signout() {
    this.cookieService.deleteAll();
    this.router.navigate(['/signin'])
  }
}
