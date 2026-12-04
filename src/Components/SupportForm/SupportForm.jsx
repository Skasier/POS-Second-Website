
import { useState } from "react";
import FormField from "../FormField/FormField";
import FileUpload from "../FileUpload/FileUpload";
import NoticeBox from "../NoticeBox/NoticeBox";
import Button from "../Button/Button";
import "./SupportForm.css";

const TITLE_MAX = 35;
const CATEGORIES = ["Hardware", "Software", "Website", "Payments", "Other"];

const EMPTY_FORM = { title: "", category: "", description: "" };

export default function SupportForm({ onSubmitted, onCreateTicket }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const update = (field) => (e) => {
    setForm((current) => ({ ...current, [field]: e.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};

    if (!form.title.trim()) next.title = "Enter a title.";
    if (!form.category) next.category = "Choose a category.";
    if (!form.description.trim()) next.description = "Describe the problem.";

    return next;
  };

  const handleClear = () => {
    setForm(EMPTY_FORM);
    setFiles([]);
    setErrors({});
    setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const next = validate();
    setErrors(next);
    setSubmitError("");

    if (Object.keys(next).length > 0) return;

    if (!onCreateTicket) {
      setSubmitError("Ticket submission has not been connected yet.");
      return;
    }

    try {
      setSubmitting(true);

      const ticket = await onCreateTicket({
        ...form,
        files,
      });

      handleClear();
      onSubmitted?.(ticket);
    } catch (error) {
      setSubmitError(error.message || "Could not create your ticket.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="support-form" onSubmit={handleSubmit} noValidate>
      <h2 className="support-form__heading">Make a support request</h2>

      <p className="support-form__hint">
        Fields marked <span className="support-form__req">*</span> are required.
      </p>

      {submitError && (
        <p role="alert" className="support-form__error">
          {submitError}
        </p>
      )}

      <div className="support-form__row">
        <FormField
          id="title"
          label="Title"
          required
          grow
          hint={`${form.title.length} / ${TITLE_MAX} characters`}
          error={errors.title}
        >
          <input
            id="title"
            className="form-control"
            type="text"
            maxLength={TITLE_MAX}
            value={form.title}
            onChange={update("title")}
            aria-invalid={!!errors.title}
          />
        </FormField>

        <FormField
          id="category"
          label="Category"
          required
          grow
          error={errors.category}
        >
          <select
            id="category"
            className="form-control"
            value={form.category}
            onChange={update("category")}
            aria-invalid={!!errors.category}
          >
            <option value="" disabled>
              Select a category
            </option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        id="description"
        label="Description"
        required
        error={errors.description}
      >
        <textarea
          id="description"
          className="form-control"
          rows={5}
          value={form.description}
          onChange={update("description")}
          aria-invalid={!!errors.description}
        />
      </FormField>

      <FileUpload files={files} onChange={setFiles} />

      <div className="support-form__notice">
        <NoticeBox title="Before you submit">
          <p>
            Include the device, any error message and the steps you’ve already tried.
          </p>
          <p>Don’t share passwords, card details or customer data.</p>
        </NoticeBox>
      </div>

      <div className="support-form__actions">
        <Button
          variant="outline"
          type="button"
          onClick={handleClear}
          disabled={submitting}
        >
          Clear
        </Button>

        <Button variant="primary" type="submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit ticket"}
        </Button>
      </div>
    </form>
  );
}
