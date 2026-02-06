import { prisma } from '../../config/db';

export const getUserBids = async (userId: string) => {
    return prisma.bid.findMany({
        where: { userId },
        include: {
            auction: true // Include auction details so we show Title/Image
        },
        orderBy: { createdAt: 'desc' }
    });
};

export const getUserAuctions = async (userId: string) => {
    return prisma.auction.findMany({
        where: { sellerId: userId },
        orderBy: { createdAt: 'desc' }
    });
};