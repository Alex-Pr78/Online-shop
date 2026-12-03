import { useState } from "react";
import { createFeedback } from "../../http/deviceAPI";

export const FeedbackForm = ({ deviceId, onFeedbackAdded }) => {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      await createFeedback(deviceId, content);
      setContent("");
      onFeedbackAdded();
    } catch (error) {
      alert(error.response?.data?.message || "Ошибка при отправке");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Напишите ваш отзыв..."
        style={{ width: "100%", minHeight: "80px", padding: "10px" }}
      />
      <button type="submit" disabled={loading || !content.trim()}>
        {loading ? "Отправка..." : "Отправить отзыв"}
      </button>
    </form>
  );
};