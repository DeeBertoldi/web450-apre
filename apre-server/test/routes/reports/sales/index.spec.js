/**
 * Author: Professor Krasso (edited by Daniella Bertoldi)
 * Date: 10 September 2024
 * File: index.spec.js
 * Description: Test the sales report API
 */

// Require the modules
const request = require('supertest');
const app = require('../../../../src/app');
const { mongo } = require('../../../../src/utils/mongo');

jest.mock('../../../../src/utils/mongo');

// Test the sales report API
describe('Apre Sales Report API - Regions', () => {
  beforeEach(() => {
    mongo.mockClear();
  });

  // Test the sales/regions endpoint
  it('should fetch a list of distinct sales regions', async () => {
    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: jest.fn().mockReturnThis(),
        distinct: jest.fn().mockResolvedValue(['North', 'South', 'East', 'West'])
      };
      await callback(db);
    });

    const response = await request(app).get('/api/reports/sales/regions');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(['North', 'South', 'East', 'West']);
  });

  // Test the sales/regions endpoint with invalid endpoint
  it('should return 404 for an invalid endpoint', async () => {
    const response = await request(app).get('/api/reports/sales/invalid-endpoint');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      message: 'Not Found',
      status: 404,
      type: 'error'
    });
  });

  // Test the sales/regions endpoint with no regions found
  it('should return 200 with an empty array if no regions are found', async () => {
    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: jest.fn().mockReturnThis(),
        distinct: jest.fn().mockResolvedValue([])
      };
      await callback(db);
    });

    const response = await request(app).get('/api/reports/sales/regions');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});

// Test the sales report API
describe('Apre Sales Report API - Sales by Region', () => {
  beforeEach(() => {
    mongo.mockClear();
  });

  // Test the sales/regions/:region endpoint
  it('should fetch sales data for a specific region, grouped by salesperson', async () => {
    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: jest.fn().mockReturnThis(),
        aggregate: jest.fn().mockReturnValue({
          toArray: jest.fn().mockResolvedValue([
            {
              salesperson: 'John Doe',
              totalSales: 1000
            },
            {
              salesperson: 'Jane Smith',
              totalSales: 1500
            }
          ])
        })
      };
      await callback(db);
    });

    const response = await request(app).get('/api/reports/sales/regions/north');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([
      {
        salesperson: 'John Doe',
        totalSales: 1000
      },
      {
        salesperson: 'Jane Smith',
        totalSales: 1500
      }
    ]);
  });

  it('should return 200 and an empty array if no sales data is found for the region', async () => {
    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: jest.fn().mockReturnThis(),
        aggregate: jest.fn().mockReturnValue({
          toArray: jest.fn().mockResolvedValue([])
        })
      };
      await callback(db);
    });

    const response = await request(app).get('/api/reports/sales/regions/unknown-region');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  it('should return 404 for an invalid endpoint', async () => {
    const response = await request(app).get('/api/reports/sales/invalid-endpoint');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      message: 'Not Found',
      status: 404,
      type: 'error'
    });
  });
});

// Week 2 Major Task M-064: Test the monthly sales report API.
describe('Apre Sales Report API - Monthly Sales', () => {
  beforeEach(() => {
    mongo.mockClear();
  });

  // Week 2 Major Task M-064: Test that monthly sales data is fetched and grouped by month.
  it('should fetch monthly sales data grouped by month', async () => {
    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: jest.fn().mockReturnThis(),
        aggregate: jest.fn().mockReturnValue({
          toArray: jest.fn().mockResolvedValue([
            {
              month: 'January',
              totalSales: 1000
            },
            {
              month: 'February',
              totalSales: 1500
            },
            {
              month: 'March',
              totalSales: 2000
            }
          ])
        })
      };

      await callback(db);
    });

    const response = await request(app).get('/api/reports/sales/monthly-sales');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([
      {
        month: 'January',
        totalSales: 1000
      },
      {
        month: 'February',
        totalSales: 1500
      },
      {
        month: 'March',
        totalSales: 2000
      }
    ]);
  });

  // Week 2 Major Task M-064: Test that the API returns an empty array when no monthly sales data is found.
  it('should return 200 and an empty array if no monthly sales data is found', async () => {
    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: jest.fn().mockReturnThis(),
        aggregate: jest.fn().mockReturnValue({
          toArray: jest.fn().mockResolvedValue([])
        })
      };

      await callback(db);
    });

    const response = await request(app).get('/api/reports/sales/monthly-sales');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  // Week 2 Major Task M-064: Test invalid monthly sales endpoint handling.
  it('should return 404 for an invalid monthly sales endpoint', async () => {
    const response = await request(app).get('/api/reports/sales/monthly-sales/invalid-endpoint');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      message: 'Not Found',
      status: 404,
      type: 'error'
    });
  });
});