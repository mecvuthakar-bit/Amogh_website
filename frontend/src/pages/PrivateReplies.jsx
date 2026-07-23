import { useState } from "react";
import { fetchResponses } from "../lib/api.js";

function formatDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function PrivateReplies() {
  const [key, setKey] = useState("");
  const [responses, setResponses] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function unlock(event) {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const data = await fetchResponses(key);
      setResponses(data.responses);
      setStatus(data.responses.length ? "" : "No response has been submitted yet.");
    } catch (error) {
      setResponses([]);
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-page">
      <a href="/" className="back-link">← Back to website</a>
      <section className="admin-shell">
        <span className="micro-label">PRIVATE OWNER VIEW</span>
        <h1>Her responses</h1>
        <p>Enter the backend ADMIN_KEY. It is never stored in the browser.</p>

        <form onSubmit={unlock} className="admin-unlock">
          <input
            type="password"
            value={key}
            onChange={(event) => setKey(event.target.value)}
            placeholder="Private access key"
            autoComplete="current-password"
            required
          />
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? "Opening..." : "Open replies"}
          </button>
        </form>

        {status && <p className="admin-status">{status}</p>}

        <div className="reply-list">
          {responses.map((item) => (
            <article className="reply-card" key={item._id}>
              <div className="reply-topline">
                <strong>{item.answer}</strong>
                <time>{formatDate(item.createdAt)}</time>
              </div>
              {item.message && <p>{item.message}</p>}
              {(item.plan?.activity || item.plan?.preferredDate || item.plan?.preferredTime) && (
                <div className="reply-plan">
                  <span>Suggested next step</span>
                  <strong>
                    {[item.plan.activity, item.plan.preferredDate, item.plan.preferredTime]
                      .filter(Boolean)
                      .join(" · ")}
                  </strong>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
