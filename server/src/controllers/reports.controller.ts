import { reportService } from "~/services/reports.service";
import { created } from "~/utils/api.response";
import { Request, Response } from "express";
export const createReportController = async (req: Request, res: Response) => {
  const userId = req.decoded_authorization?.user_id;
  const { category, title, description, screenshotUrl } = req.body;

  if (!category || !title?.trim() || !description?.trim()) {
    return res.status(400).json({
      success: false,
      message: "Category, title and description are required",
    });
  }

  const data = await reportService.crateReport({
    userId,
    category,
    title: title.trim(),
    description: description.trim(),
    screenshotUrl,
  });
  return created(res, data, "Report submitted successfully");
};
