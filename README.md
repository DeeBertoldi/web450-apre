# WEB450 APRE

## Project

APRE stands for Agent Performance Reporting Engine. This is a MEAN stack application used for WEB450 coursework.

## Week 2 Major Development Task

### Task Completed

M-064: Create an API to fetch monthly sales data and build an Angular component to display monthly sales using ChartComponent or TableComponent with 3 unit tests each.

### Summary of Work

For this task, I added a new Monthly Sales report to the APRE application.

The work included:

- Added a new server API endpoint for monthly sales data.
- Added three server unit tests for the monthly sales API.
- Created a new Angular Monthly Sales component.
- Displayed monthly sales data using the existing APRE TableComponent.
- Added the Monthly Sales route to the Angular routing file.
- Added the Monthly Sales link under the Sales Reports side menu.
- Added three Angular unit tests for the Monthly Sales component.

## New Server API Endpoint

```text
GET /api/reports/sales/monthly-sales