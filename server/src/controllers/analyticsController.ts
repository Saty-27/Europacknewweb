import { Request, Response } from 'express';
import PageVisit from '../models/PageVisit';

export const logVisit = async (req: Request, res: Response) => {
  try {
    const { url, referrer, sessionId } = req.body;
    const userAgent = req.headers['user-agent'] || '';
    const ip = req.ip || '';

    await PageVisit.create({
      url,
      referrer,
      sessionId,
      userAgent,
      ip
    });

    res.status(200).json({ success: true });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export const getStats = async (req: Request, res: Response) => {
  try {
    const totalVisits = await PageVisit.countDocuments();
    const uniqueSessions = await PageVisit.distinct('sessionId');
    
    // Top visited pages
    const topPages = await PageVisit.aggregate([
      { $group: { _id: '$url', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Real figures for the dashboard's headline cards. These were showing
    // zero because nothing computed them: "Monthly Traffic" read a socket
    // payload that carried a hardcoded number, and "Active Quotes" was
    // literally the digit 0 in the markup — while 200+ genuine page visits
    // sat in this collection unused.
    // The date field on this model is `timestamp`, not `createdAt` — the
    // schema sets no Mongoose timestamps. Querying createdAt silently
    // matched nothing and returned 0 against 200+ real visits, which looked
    // exactly like having no traffic. There is already an index on it.
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const monthlyVisits = await PageVisit.countDocuments({ timestamp: { $gte: thirtyDaysAgo } });

    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const dailyVisits = await PageVisit.countDocuments({ timestamp: { $gte: oneDayAgo } });

    // Enquiries awaiting a reply, counted across both places the site writes
    // them: the contact form and the enquiry modal.
    const db = PageVisit.db;
    const countPending = async (name: string) => {
      try {
        return await db.collection(name).countDocuments({ status: { $ne: 'inactive' } });
      } catch {
        return 0;
      }
    };
    const activeQuotes = (await countPending('contactforms')) + (await countPending('enquiries')) + (await countPending('quotes'));

    res.status(200).json({
      success: true,
      data: {
        totalVisits,
        uniqueVisitors: uniqueSessions.length,
        monthlyVisits,
        dailyVisits,
        activeQuotes,
        topPages
      }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
