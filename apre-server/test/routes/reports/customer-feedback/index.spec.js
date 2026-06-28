/**
 * Author: Professor Krasso
 * Date: 10 September 2024
 * File: index.spec.js
 * Description: Test the customer feedback API
 *
 * Week 4 Major Task M-105:
 * Added three unit tests for the general customer feedback report API endpoint.
 * These tests verify that the endpoint fetches customer feedback data,
 * handles empty results, and queries the correct MongoDB collection.
 */

// Require the modules
const request = require('supertest');
const app = require('../../../../src/app');
const { mongo } = require('../../../../src/utils/mongo');

jest.mock('../../../../src/utils/mongo');

// Test the customer feedback API
describe('Apre Customer Feedback API', () => {
  beforeEach(() => {
    mongo.mockClear();
  });

  // Week 4 Major Task M-105:
  // Test that the general customer feedback endpoint returns customer feedback data.
  it('should fetch customer feedback data for the customer feedback report', async () => {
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

    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: jest.fn().mockReturnValue({
          find: jest.fn().mockReturnValue({
            sort: jest.fn().mockReturnValue({
              toArray: jest.fn().mockResolvedValue(mockCustomerFeedback)
            })
          })
        })
      };

      await callback(db);
    });

    const response = await request(app).get('/api/reports/customer-feedback');

    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockCustomerFeedback);
  });

  // Week 4 Major Task M-105:
  // Test that the general customer feedback endpoint handles an empty result set.
  it('should return an empty array when no customer feedback data exists', async () => {
    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: jest.fn().mockReturnValue({
          find: jest.fn().mockReturnValue({
            sort: jest.fn().mockReturnValue({
              toArray: jest.fn().mockResolvedValue([])
            })
          })
        })
      };

      await callback(db);
    });

    const response = await request(app).get('/api/reports/customer-feedback');

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  // Week 4 Major Task M-105:
  // Test that the endpoint queries the customerFeedback collection with the expected projection and sort.
  it('should query the customerFeedback collection for the customer feedback report', async () => {
    const toArrayMock = jest.fn().mockResolvedValue([]);
    const sortMock = jest.fn().mockReturnValue({
      toArray: toArrayMock
    });
    const findMock = jest.fn().mockReturnValue({
      sort: sortMock
    });
    const collectionMock = jest.fn().mockReturnValue({
      find: findMock
    });

    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: collectionMock
      };

      await callback(db);
    });

    const response = await request(app).get('/api/reports/customer-feedback');

    expect(response.status).toBe(200);
    expect(collectionMock).toHaveBeenCalledWith('customerFeedback');
    expect(findMock).toHaveBeenCalledWith(
      {},
      {
        projection: {
          _id: 0,
          date: 1,
          channel: 1,
          rating: 1,
          feedbackType: 1,
          performanceMetrics: 1
        }
      }
    );
    expect(sortMock).toHaveBeenCalledWith({ date: 1 });
  });

  // Test the channel-rating-by-month endpoint
  it('should fetch average customer feedback ratings by channel for a specified month', async () => {
    mongo.mockImplementation(async (callback) => {
      const db = {
        collection: jest.fn().mockReturnThis(),
        aggregate: jest.fn().mockReturnValue({
          toArray: jest.fn().mockResolvedValue([
            {
              channels: ['Email', 'Phone'],
              ratingAvg: [4.5, 3.8]
            }
          ])
        })
      };
      await callback(db);
    });

    const response = await request(app).get('/api/reports/customer-feedback/channel-rating-by-month?month=1');

    expect(response.status).toBe(200);

    expect(response.body).toEqual([
      {
        channels: ['Email', 'Phone'],
        ratingAvg: [4.5, 3.8]
      }
    ]);
  });

  // Test the channel-rating-by-month endpoint with missing parameters
  it('should return 400 if the month parameter is missing', async () => {
    const response = await request(app).get('/api/reports/customer-feedback/channel-rating-by-month');

    expect(response.status).toBe(400);

    expect(response.body).toEqual({
      message: 'month and channel are required',
      status: 400,
      type: 'error'
    });
  });

  // Test the channel-rating-by-month endpoint with an invalid month
  it('should return 404 for an invalid endpoint', async () => {
    const response = await request(app).get('/api/reports/customer-feedback/invalid-endpoint');

    expect(response.status).toBe(404);

    expect(response.body).toEqual({
      message: 'Not Found',
      status: 404,
      type: 'error'
    });
  });
});