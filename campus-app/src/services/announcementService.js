
const API_URL = "http://localhost:5000/api/announcements";

export const fetchAnnouncements = async ({
  page = 1,
  limit = 5,
  sortBy = "createdAt",
  sortOrder = "DESC",
} = {}) => {
  try {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
      sortBy,
      sortOrder,
    });

    const response = await fetch(`${API_URL}?${params}`);

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status}`);
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error("Unable to fetch announcements");
    }

    return result;
  } catch (error) {
    console.error("Announcement API Error:", error);
    throw error;
  }
};
