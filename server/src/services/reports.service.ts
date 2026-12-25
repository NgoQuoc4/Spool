import prisma from "./prisma.service";

class ReportService {
  async crateReport({
    userId,
    category,
    title,
    description,
    screenshotUrl,
  }: {
    userId?: string;
    category: string;
    title: string;
    description: string;
    screenshotUrl?: string;
  }) {
    return prisma.report.create({
      data: {
        user_id: userId ?? null,
        category,
        title,
        description,
        screenshot_url: screenshotUrl ?? null,
      },
    });
  }
}

export const reportService = new ReportService();
