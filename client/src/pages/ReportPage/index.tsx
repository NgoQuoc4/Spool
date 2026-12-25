import { mediasApi } from "@/apis/medias.api";
import { reportsApi } from "@/apis/reports.api";
import { useAppStore } from "@/stores/useAppStore";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

const CATEGORIES = [
  { value: "bug", label: "Lỗi kỹ thuật / Chức năng" },
  { value: "ui", label: "Lỗi giao diện" },
  { value: "performance", label: "Hiệu năng / Tải chậm" },
  { value: "content", label: "Báo cáo nội dung vi phạm" },
  { value: "other", label: "Khác" },
];

const ReportPage = () => {
  const { showToast } = useAppStore();
  const [category, setCategory] = useState("bug");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const reportMutation = useMutation({
    mutationFn: async () => {
      let screenshotUrl: string | undefined;
      if (file) {
        const formData = new FormData();
        formData.append("image", file);
        const uploadRes = await mediasApi.uploadImage(formData);
        screenshotUrl = uploadRes.data.url?.[0];
      }
      return reportsApi.createReport({
        category,
        title,
        description,
        screenshotUrl,
      });
    },
    onSuccess: () => {
      showToast("Cảm ơn bạn! Báo cáo sự cố đã được gửi.");
      setTitle("");
      setDescription("");
      setFile(null);
    },
    onError: () => {
      showToast("Không thể gửi báo cáo. Vui lòng thử lại!");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      showToast("Vui lòng nhập đầy đủ tiêu đề và mô tả.");
      return;
    }
    reportMutation.mutate();
  };

  return (
    <div className="feed-column">
      <div
        style={{
          padding: "16px 20px",
          fontWeight: 700,
          fontSize: "17px",
        }}
      >
        Báo cáo sự cố
      </div>

      <section className="feed-section" style={{ padding: "20px" }}>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <label
            style={{ display: "flex", flexDirection: "column", gap: "6px" }}
          >
            <span style={{ fontWeight: 600, fontSize: "14px" }}>
              Loại sự cố
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                padding: "10px 12px",
                borderRadius: "10px",
                border: "1px solid var(--border-color)",
                background: "var(--bg-card)",
                color: "var(--text-primary)",
              }}
            >
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>

          <label
            style={{ display: "flex", flexDirection: "column", gap: "6px" }}
          >
            <span style={{ fontWeight: 600, fontSize: "14px" }}>Tiêu đề</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Tóm tắt ngắn gọn vấn đề bạn gặp phải..."
              style={{
                padding: "10px 12px",
                borderRadius: "10px",
                border: "1px solid var(--border-color)",
                background: "var(--bg-card)",
                color: "var(--text-primary)",
              }}
            />
          </label>

          <label
            style={{ display: "flex", flexDirection: "column", gap: "6px" }}
          >
            <span style={{ fontWeight: 600, fontSize: "14px" }}>
              Mô tả chi tiết
            </span>
            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Mô tả các bước xảy ra lỗi hoặc nội dung cần báo cáo..."
              style={{
                padding: "10px 12px",
                borderRadius: "10px",
                border: "1px solid var(--border-color)",
                background: "var(--bg-card)",
                color: "var(--text-primary)",
                resize: "vertical",
              }}
            />
          </label>

          <label
            style={{ display: "flex", flexDirection: "column", gap: "6px" }}
          >
            <span style={{ fontWeight: 600, fontSize: "14px" }}>
              Ảnh chụp màn hình (tuỳ chọn)
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </label>

          <button
            type="submit"
            disabled={reportMutation.isPending}
            style={{
              padding: "10px 18px",
              borderRadius: "10px",
              border: "none",
              background: "var(--text-main)",
              color: "var(--bg-main)",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {reportMutation.isPending ? "Đang gửi..." : "Gửi báo cáo"}
          </button>
        </form>
      </section>
    </div>
  );
};

export default ReportPage;
