import { ENDPOINTS } from "@/constants/endpoints";
import http from "./http";

export interface CreateReportBody {
  category: string;
  title: string;
  description: string;
  screenshotUrl?: string;
}
export const reportsApi = {
  createReport: (body: CreateReportBody) => http.post(ENDPOINTS.REPORTS, body),
};
