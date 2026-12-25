import { Router } from "express";
import { createReportController } from "~/controllers/reports.controller";
import { optionalAccessTokenValidator } from "~/middlewares/users.middlewares";
import { wrapAsync } from "~/utils/handles";

const reportRouter = Router();

reportRouter.post(
  "/",
  optionalAccessTokenValidator,
  wrapAsync(createReportController),
);

export default reportRouter;
