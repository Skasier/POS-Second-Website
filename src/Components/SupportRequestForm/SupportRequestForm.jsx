import { useState } from "react";
import Attachments from "../Attachments/Attachments.jsx";
import { getFileError } from "../Attachments/attachmentValidation.js";
import BeforeSubmit from "../BeforeSubmit/BeforeSubmit.jsx";
import "./SupportRequestForm.css";

function validateForm({ title, category, description, files }) {
  return {
    title: !title.trim()
      ? "Title is required."
      : title.length > 35
        ? `Title must be 35 characters or fewer (${title.length}/35).`
        : "",
    category: category ? "" : "Choose a category.",
    description: description.trim() ? "" : "Description is required.",
    attachments: files.some((file) => getFileError(file)),
  };
}

function SupportRequestForm() {
  const [title, setTitle] = useState("Online orders missing");
  const [category, setCategory] = useState("Hardware");
  const [description, setDescription] = useState(
    "Customers can pay on our website but the orders don't appear on the till. It started around 6pm."
  );
  const [files, setFiles] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState("");

  const validationErrors = validateForm({ title, category, description, files });
  const visibleErrors = submitted ? validationErrors : {};
  const errorCount = Object.values(visibleErrors).filter(Boolean).length;

  const clearForm = () => {
    setTitle("");
    setCategory("");
    setDescription("");
    setFiles([]);
    setSubmitted(false);
    setSubmissionStatus("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);

    if (Object.values(validationErrors).some(Boolean)) {
      setSubmissionStatus("invalid");
      return;
    }

    setSubmissionStatus("not-connected");
  };

  return (
    <section className="support-card">
      <h2>Make a support request</h2>
      <p className="required-note">Fields marked <em>*</em> are required.</p>

      <form
        className={`support-form${submissionStatus ? " has-result" : ""}`}
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="field-row">
          <label className="field">
            <span className="field-label">Title <em>*</em></span>
            <input
              className={visibleErrors.title ? "field-invalid" : ""}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              aria-invalid={Boolean(visibleErrors.title)}
              aria-describedby={visibleErrors.title ? "title-error" : undefined}
            />
            <span className="character-count">{title.length}/35 characters</span>
            {visibleErrors.title && (
              <span className="field-error" id="title-error">
                {visibleErrors.title}
              </span>
            )}
          </label>

          <label className="field">
            <span className="field-label">Category <em>*</em></span>
            <select
              className={visibleErrors.category ? "field-invalid" : ""}
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              aria-invalid={Boolean(visibleErrors.category)}
            >
              <option value="">Select category</option>
              <option>Hardware</option>
              <option>Software</option>
              <option>Payments</option>
              <option>Orders</option>
              <option>Account</option>
            </select>
            {visibleErrors.category && (
              <span className="field-error">{visibleErrors.category}</span>
            )}
          </label>
        </div>

        <label className="field description-field">
          <span className="field-label">Description <em>*</em></span>
          <textarea
            className={visibleErrors.description ? "field-invalid" : ""}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            aria-invalid={Boolean(visibleErrors.description)}
          />
          {visibleErrors.description && (
            <span className="field-error">{visibleErrors.description}</span>
          )}
        </label>

        <Attachments files={files} onFilesChange={setFiles} />
        <BeforeSubmit />

        {submissionStatus === "invalid" && errorCount > 0 && (
          <div className="form-alert" role="alert">
            <span>Your ticket was not sent.</span>
            <span>
              Please fix {errorCount} {errorCount === 1 ? "field" : "fields"} before
              submitting.
            </span>
          </div>
        )}
        {submissionStatus === "not-connected" && (
          <div className="form-alert form-alert-info" role="status">
            Your form is valid, but ticket submission is not connected yet.
          </div>
        )}

        <div className="form-actions">
          <button className="clear-button" type="button" onClick={clearForm}>
            Clear
          </button>
          <button className="submit-button" type="submit">
            {submitted ? "Try again" : "Submit ticket"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default SupportRequestForm;
