import { Router } from 'express';
import { authenticate } from '../../common/middleware/auth.middleware';
import { getMyBids, getMyAuctions } from './user.controller';

const router = Router();

// Apply auth middleware to all routes here
router.use(authenticate);

router.get('/bids', getMyBids);
router.get('/auctions', getMyAuctions);

export default router;