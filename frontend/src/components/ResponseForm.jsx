import { useState } from "react";
import { submitResponse } from "../lib/api.js";

const answerOptions = [
  "I need some time",
  "Let’s talk",
  "I am ready to fix this together",
  "Custom response",
];

const activities = ["", "Coffee", "Long walk", "Dinner", "Video call", "Just talk"];

const initialState = {
  answer: "",
  message: "",
  visitorNote: "",
  plan: { activity: "", preferredDate: "", preferredTime: "" },
};

export default function ResponseForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);

  function updatePlan(field, value) {
    setForm((current) => ({ ...current, plan: { ...current.plan, [field]: value } }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: "", text: "" });

    if (!form.answer) {
      setStatus({ type: "error", text: "Please choose the response that feels closest to you." });
      return;
    }

    setSubmitting(true);
    try {
      const data = await submitResponse(form);
      setStatus({ type: "success", text: data.message });
      setForm(initialState);
    } catch (error) {
      setStatus({ type: "error", text: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="section response-section" id="response">
      <div className="response-shell reveal">
        <div className="response-copy">
          <span className="micro-label">YOUR FEELINGS COME FIRST</span>
          <h2>You do not owe me an immediate answer.</h2>
          <p>
            Choose what feels true. Your response will be stored privately, and there is no “wrong” option here.
          </p>
          <blockquote>“Real care leaves room for an honest no, a not yet, or a difficult conversation.”</blockquote>
        </div>

        <form className="response-form" onSubmit={handleSubmit}>
          <fieldset>
            <legend>What feels closest to your heart right now?</legend>
            <div className="answer-options">
              {answerOptions.map((option) => (
                <label key={option} className={form.answer === option ? "selected" : ""}>
                  <input
                    type="radio"
                    name="answer"
                    value={option}
                    checked={form.answer === option}
                    onChange={(event) => setForm({ ...form, answer: event.target.value })}
                  />
                  <span className="radio-dot" />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="field">
            <span>Your message (optional)</span>
            <textarea
              rows="5"
              maxLength="1200"
              placeholder="Say anything you need me to understand..."
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
            />
            <small>{form.message.length}/1200</small>
          </label>

          <div className="plan-box">
            <div>
              <strong>Only when you are comfortable</strong>
              <span>Suggest a gentle next step, or leave this empty.</span>
            </div>
            <div className="plan-grid">
              <label className="field">
                <span>Activity</span>
                <select value={form.plan.activity} onChange={(event) => updatePlan("activity", event.target.value)}>
                  {activities.map((activity) => (
                    <option value={activity} key={activity || "empty"}>{activity || "No plan yet"}</option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Date</span>
                <input type="date" value={form.plan.preferredDate} onChange={(event) => updatePlan("preferredDate", event.target.value)} />
              </label>
              <label className="field">
                <span>Time</span>
                <input type="time" value={form.plan.preferredTime} onChange={(event) => updatePlan("preferredTime", event.target.value)} />
              </label>
            </div>
          </div>

          {status.text && <p className={`form-status ${status.type}`}>{status.text}</p>}

          <button className="primary-button submit-button" type="submit" disabled={submitting}>
            {submitting ? "Saving privately..." : "Send my honest response"}
          </button>
        </form>
      </div>
    </section>
  );
}
