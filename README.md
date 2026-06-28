# WEB450 APRE

## Project

APRE stands for Agent Performance Reporting Engine. This is a MEAN stack application used for WEB450 coursework.

---

## Week 2 Major Development Task

### Task Completed

M-064: Create an API to fetch monthly sales data and build an Angular component to display monthly sales using ChartComponent or TableComponent with 3 unit tests each.

### Summary of Work

For this task, I added a new Monthly Sales report to the APRE application.

The work included:

* Added a new server API endpoint for monthly sales data.
* Added three server unit tests for the monthly sales API.
* Created a new Angular Monthly Sales component.
* Displayed monthly sales data using the existing APRE TableComponent.
* Added the Monthly Sales route to the Angular routing file.
* Added the Monthly Sales link under the Sales Reports side menu.
* Added three Angular unit tests for the Monthly Sales component.

### New Server API Endpoint

```text
GET /api/reports/sales/monthly-sales
```

---

## Week 4 Major Development Task

### Task Completed

M-105: Create an API to fetch customer feedback data and build an Angular component to display customer feedback using ChartComponent or TableComponent with 3 unit tests each.

### Summary of Work

For this task, I added a new Customer Feedback Report to the APRE application.

The work included:

* Added a new server API endpoint for customer feedback data.
* Added three server unit tests for the customer feedback API.
* Created a new Angular Customer Feedback Report component.
* Displayed customer feedback data using the existing APRE TableComponent.
* Added the Customer Feedback Report route to the Angular routing file.
* Added the Customer Feedback Report link under the Customer Feedback Reports side menu.
* Added three Angular unit tests for the Customer Feedback Report component.

### New Server API Endpoint

```text
GET /api/reports/customer-feedback
```

This endpoint returns customer feedback records with the following fields:

```text
date
channel
rating
feedbackType
performanceMetrics
```

### New Angular Route

```text
/reports/customer-feedback/customer-feedback-report
```

### Files Updated or Added

```text
apre-server/src/routes/reports/customer-feedback/index.js
apre-server/test/routes/reports/customer-feedback/index.spec.js
apre-client/src/app/reports/customer-feedback/customer-feedback-report/customer-feedback-report.component.ts
apre-client/src/app/reports/customer-feedback/customer-feedback-report/customer-feedback-report.component.spec.ts
apre-client/src/app/app.routes.ts
apre-client/src/app/layouts/main-layout/main-layout.component.ts
```

### Testing

Server tests were run with:

```bash
cd apre-server
npm test
```

Client M-105 component tests were run with:

```bash
cd apre-client
npm test -- --watch=false --browsers=ChromeHeadless --include='**/customer-feedback-report.component.spec.ts'
```

### Screenshots

Before screenshot: Customer Feedback Reports section before adding the M-105 Customer Feedback Report route, API, and Angular table component.

After screenshot: M-105 Customer Feedback Report added to the Customer Feedback Reports menu and displaying customer feedback data in the Angular table component.
