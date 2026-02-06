import { Request, Response } from 'express';
import { catchAsync } from '../../common/utils/catchAsync';
import { ApiResponse } from '../../common/utils/ApiResponse';
import { getUserBids, getUserAuctions } from './user.service';

export const getMyBids = catchAsync(async (req: Request, res: Response) => {
    const bids = await getUserBids(req.user!.userId);
    return ApiResponse.success(res, 'My bids fetched', bids);
});

export const getMyAuctions = catchAsync(async (req: Request, res: Response) => {
    const auctions = await getUserAuctions(req.user!.userId);
    return ApiResponse.success(res, 'My auctions fetched', auctions);
});