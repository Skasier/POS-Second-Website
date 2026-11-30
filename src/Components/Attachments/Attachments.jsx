import { useEffect, useRef } from "react";
import { getFileError, formatFileSize } from "./attachmentValidation.js";
import "./Attachments.css";

function Attachments({ files, onFilesChange }) {
  const fileInputRef = useRef(null);
  const addFiles = (selectedFiles) => onFilesChange(Array.from(selectedFiles));

  useEffect(() => {
    if (files.length === 0 && fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, [files]);

  return (
    <div className="attachments">
      <span className="field-label">Attachments (Optional)</span>
      <button
        className={`drop-zone${files.length ? " has-files" : ""}`}
        type="button"
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          addFiles(event.dataTransfer.files);
        }}
      >
        {files.length ? (
          <span className="selected-files">
            {files.map((file) => {
              const error = getFileError(file);

              return (
                <span
                  className={`attachment-item${error ? " invalid-file" : ""}`}
                  key={`${file.name}-${file.size}-${file.lastModified}`}
                >
                  <span>{file.name} · {formatFileSize(file.size)}</span>
                  {error && <span className="attachment-error">{error}</span>}
                </span>
              );
            })}
          </span>
        ) : (
          <span>Drag files here or browse</span>
        )}
      </button>
      <input
        ref={fileInputRef}
        className="file-input"
        type="file"
        multiple
        onChange={(event) => addFiles(event.target.files)}
      />
      <p className="file-types">PNG, JPG or PDF, up to 50 MB each</p>
    </div>
  );
}

export default Attachments;
