import { useRef, useState } from "react";
import FormField from "../FormField/FormField";
import "./FileUpload.css";

const DEFAULT_TYPES = ["image/png", "image/jpeg", "application/pdf"];

export default function FileUpload({
  files,
  onChange, // (newFilesArray) => void
  maxMb = 50,
  allowedTypes = DEFAULT_TYPES,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");

  const addFiles = (list) => {
    const accepted = [];
    let problem = "";

    for (const file of Array.from(list)) {
      if (!allowedTypes.includes(file.type)) {
        problem = `${file.name} isn't a PNG, JPG or PDF.`;
      } else if (file.size > maxMb * 1024 * 1024) {
        problem = `${file.name} is over ${maxMb} MB.`;
      } else {
        accepted.push(file);
      }
    }

    setError(problem);
    onChange([...files, ...accepted]);
  };

  const removeFile = (index) => {
    onChange(files.filter((_, i) => i !== index));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  return (
    <FormField
      id="attachments"
      label="Attachments (optional)"
      hint={`PNG, JPG or PDF, up to ${maxMb} MB each`}
      hintAlign="left"
      error={error}
    >
      <div
        className={`upload ${dragging ? "is-dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        Drag files here or{" "}
        <button
          id="attachments"
          type="button"
          className="upload__browse"
          onClick={() => inputRef.current?.click()}
        >
          browse
        </button>
        <input
          ref={inputRef}
          type="file"
          hidden
          multiple
          accept=".png,.jpg,.jpeg,.pdf"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {files.length > 0 && (
        <ul className="upload__list">
          {files.map((file, i) => (
            <li key={`${file.name}-${i}`}>
              <span>{file.name}</span>
              <button
                type="button"
                className="upload__browse"
                onClick={() => removeFile(i)}
                aria-label={`Remove ${file.name}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </FormField>
  );
}
