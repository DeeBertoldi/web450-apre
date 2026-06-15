/**
 * Author: Professor Krasso (edited by Daniella Bertoldi)
 * Date: 8/14/24
 * File: index.js
 * Description: Apre sales report API for the sales reports
 */

'use strict';

const express = require('express');
const { mongo } = require('../../../utils/mongo');

const router = express.Router();

/**
 * @description
 *
 * GET /regions
 *
 * Fetches a list of distinct sales regions.
 *
 * Example:
 * fetch('/regions')
 *  .then(response => response.json())
 *  .then(data => console.log(data));
 */
router.get('/regions', (req, res, next) => {
  try {
    mongo(async db => {
      const regions = await db.collection('sales').distinct('region');
      res.send(regions);
    }, next);
  } catch (err) {
    console.error('Error getting regions: ', err);
    next(err);
  }
});

/**
 * @description
 *
 * GET /regions/:region
 *
 * Fetches sales data for a specific region, grouped by salesperson.
 *
 * Example:
 * fetch('/regions/north')
 *  .then(response => response.json())
 *  .then(data => console.log(data));
 */
router.get('/regions/:region', (req, res, next) => {
  try {
    mongo(async db => {
      const salesReportByRegion = await db.collection('sales').aggregate([
        { $match: { region: req.params.region } },
        {
          $group: {
            _id: '$salesperson',
            totalSales: { $sum: '$amount' }
          }
        },
        {
          $project: {
            _id: 0,
            salesperson: '$_id',
            totalSales: 1
          }
        },
        {
          $sort: { salesperson: 1 }
        }
      ]).toArray();

      res.send(salesReportByRegion);
    }, next);
  } catch (err) {
    console.error('Error getting sales data for region: ', err);
    next(err);
  }
});

/**
 * @description
 *
 * GET /monthly-sales
 *
 * Fetches monthly sales data grouped by month.
 *
 * Note:
 * The current APRE sales collection does not appear to contain a populated month field,
 * so this endpoint uses a fallback label when month is null.
 *
 * Example:
 * fetch('/monthly-sales')
 *  .then(response => response.json())
 *  .then(data => console.log(data));
 */
router.get('/monthly-sales', (req, res, next) => {
  try {
    mongo(async db => {
      // Week 2 Major Task M-064: Fetch monthly sales data for the Monthly Sales report.
      const monthlySales = await db.collection('sales').aggregate([
        {
          $group: {
            _id: '$month',
            totalSales: { $sum: '$amount' }
          }
        },
        {
          $project: {
            _id: 0,
            month: { $ifNull: ['$_id', 'Monthly Sales Total'] },
            totalSales: 1
          }
        },
        {
          $sort: { month: 1 }
        }
      ]).toArray();

      res.send(monthlySales);
    }, next);
  } catch (err) {
    console.error('Error getting monthly sales data: ', err);
    next(err);
  }
});

module.exports = router;