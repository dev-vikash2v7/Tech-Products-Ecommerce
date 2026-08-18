import { Router } from 'express';
const dashboardRouter = Router();

import { getDashboardData } from '../controllers/Dashboard.controller.js';

dashboardRouter.get('/dashboard-data', getDashboardData);


export default dashboardRouter;
