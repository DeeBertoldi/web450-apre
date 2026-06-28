/**
 * Author: Professor Krasso
 * Date: 8/14/24
 * File: index.js
 * Description: Apre customer feedback API for the customer feedback reports
 *
 * Week 4 Major Task M-105:
 * Added a general customer feedback report API endpoint.
 * This endpoint fetches customer feedback records from MongoDB so the Angular client
 * can display the data in a table report.
 */

'use strict';

const express = require('express');
const { mongo } = require('../../../utils/mongo');
const createError = require('http-errors');

const router = express.Router();

/**
 * Week 4 Major Task M-105:
 *
 * GET /
 *
 * Fetches customer feedback data for the Customer Feedback Report.
 * This endpoint returns the main customer feedback fields used by the Angular table component.
 *
 * Full API path:
 * GET /api/reports/customer-feedback
 *
 * Example:
 * fetch('/api/reports/customer-feedback')
 *  .then(response => response.json())
 *  .then(data => console.log(data));
 */
router.get('/', (req, res, next) => {
  try {
    mongo(async db => {
      // Week 4 Major Task M-105:
      // Fetch customer feedback records from the customerFeedback collection.
      // The projection removes _id and keeps only the fields needed by the report table.
      const data = await db.collection('customerFeedback').find(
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
      ).sort({ date: 1 }).toArray();

      res.send(data);
    }, next);
  } catch (err) {
    console.error('Error in /api/reports/customer-feedback', err);
    next(err);
  }
});

/**
 * @description
 *
 * GET /channel-rating-by-month
 *
 * Fetches average customer feedback ratings by channel for a specified month.
 *
 * Example:
 * fetch('/channel-rating-by-month?month=1')
 *  .then(response => response.json())
 *  .then(data => console.log(data));
 */
router.get('/channel-rating-by-month', (req, res, next) => {
  try {
    const { month } = req.query;

    if (!month) {
      return next(createError(400, 'month and channel are required'));
    }

    mongo(async db => {
      const data = await db.collection('customerFeedback').aggregate([
        {
          $addFields: {
            date: { $toDate: '$date' }
          }
        },
        {
          $group: {
            _id: {
              channel: "$channel",
              month: { $month: "$date" },
            },
            ratingAvg: { $avg: '$rating' }
          }
        },
        {
          $match: {
            '_id.month': Number(month)
          }
        },
        {
          $group: {
            _id: '$_id.channel',
            ratingAvg: { $push: '$ratingAvg' }
          }
        },
        {
          $project: {
            _id: 0,
            channel: '$_id',
            ratingAvg: 1
          }
        },
        {
          $group: {
            _id: null,
            channels: { $push: '$channel' },
            ratingAvg: { $push: '$ratingAvg' }
          }
        },
        {
          $project: {
            _id: 0,
            channels: 1,
            ratingAvg: 1
          }
        }
      ]).toArray();

      res.send(data);
    }, next);

  } catch (err) {
    console.error('Error in /rating-by-date-range-and-channel', err);
    next(err);
  }
});

module.exports = router;