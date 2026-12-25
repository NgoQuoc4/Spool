import { Request, Response } from "express";
import searchsService from "~/services/searchs.service";
import { ok } from "~/utils/api.response";

export const searchController = async (req: Request, res: Response) => {
  const { query, tab = "top", before_date, after_date } = req.query;

  if (!query || typeof query !== "string" || !query.trim()) {
    return res
      .status(400)
      .json({ success: false, message: "Query is required" });
  }
  const userId = req.decoded_authorization?.user_id;
  const data = await searchsService.searchQuery({
    query: query.trim(),
    tab: (tab as "top" | "recent" | "profiles") || "top",
    userId,
    beforeDate: typeof before_date === "string" ? before_date : undefined,
    afterDate: typeof after_date === "string" ? after_date : undefined,
  });
  return ok(res, data, "Search results fetched successfully");
};

export const hastagController = async (req: Request, res: Response) => {
  const data = await searchsService.hastag();
  return ok(res, data, "Hashtags fetched successfully");
};
