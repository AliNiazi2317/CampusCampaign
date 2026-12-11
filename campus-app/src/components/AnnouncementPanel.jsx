
import { useEffect, useState } from "react";
import { fetchAnnouncements } from "../services/announcementService";

function AnnouncementPanel() {
  const [announcements, setAnnouncements] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("DESC");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAnnouncements = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await fetchAnnouncements({
          page,
          limit: 5,
          sortBy,
          sortOrder,
        });

        setAnnouncements(result.data);
        setTotalPages(result.pagination.totalPages);
      } catch (err) {
        setError("Unable to load announcements. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadAnnouncements();
  }, [page, sortBy, sortOrder]);

  const handleSortChange = (event) => {
    setSortBy(event.target.value);
    setPage(1);
  };

  const handleOrderChange = (event) => {
    setSortOrder(event.target.value);
    setPage(1);
  };

  return (
    <div className="panel announcements-panel">
      <div className="panel-heading">
        <div className="section-heading">
          <div className="section-icon">♧</div>
          <div>
            <h2>Latest Announcements</h2>
            <p>Stay informed with important university updates</p>
          </div>
        </div>

        <span className="view-all">Live Updates</span>
      </div>

      <div className="announcement-controls">
        <label>
          Sort by:
          <select value={sortBy} onChange={handleSortChange}>
            <option value="createdAt">Date Created</option>
            <option value="title">Title</option>
            <option value="priority">Priority</option>
            <option value="publishedAt">Published Date</option>
          </select>
        </label>

        <label>
          Order:
          <select value={sortOrder} onChange={handleOrderChange}>
            <option value="DESC">Newest First</option>
            <option value="ASC">Oldest First</option>
          </select>
        </label>
      </div>

      <div className="announcement-list">
        {loading && <p>Loading announcements...</p>}

        {error && <p role="alert">{error}</p>}

        {!loading && !error && announcements.length === 0 && (
          <p>No announcements available yet.</p>
        )}

        {!loading &&
          !error &&
          announcements.map((item) => (
            <article className="announcement-row" key={item.id}>
              <div className="announcement-body">
                <span className="tag">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.content}</p>
              </div>

              <time>
                {new Date(item.publishedAt).toLocaleDateString()}
              </time>
            </article>
          ))}
      </div>

      <div className="announcement-pagination">
        <button
          type="button"
          disabled={page <= 1 || loading}
          onClick={() => setPage((current) => current - 1)}
        >
          Previous
        </button>

        <span>
          Page {page} of {Math.max(totalPages, 1)}
        </span>

        <button
          type="button"
          disabled={page >= totalPages || loading || totalPages === 0}
          onClick={() => setPage((current) => current + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default AnnouncementPanel;
