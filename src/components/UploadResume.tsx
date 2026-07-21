import React, { useRef, useState } from "react";
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Trash2 } from "lucide-react";

interface UploadResumeProps {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
}

export const UploadResume: React.FC<UploadResumeProps> = ({ onFileSelect, selectedFile }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File) => {
    setError(null);
    const ext = file.name.split(".").pop()?.toLowerCase();
    const allowedExtensions = ["pdf", "docx", "doc", "txt"];
    const allowedMimeTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
      "text/plain"
    ];

    if (!allowedExtensions.includes(ext || "") && !allowedMimeTypes.includes(file.type)) {
      setError("Unsupported format. Please select a PDF, DOCX, or TXT file.");
      onFileSelect(null);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("File is too large. Maximum size allowed is 10MB.");
      onFileSelect(null);
      return;
    }

    onFileSelect(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const triggerInput = () => {
    fileInputRef.current?.click();
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="w-full">
      <label className="mb-2 block text-xs font-semibold tracking-wider text-brand-text-secondary uppercase">
        1. Upload Resume
      </label>

      {/* Upload Zone */}
      {!selectedFile ? (
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          onClick={triggerInput}
          className={`relative flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all ${
            isDragActive
              ? "border-brand-black bg-brand-border/10 scale-[1.01]"
              : "border-brand-border bg-brand-card hover:border-brand-text-secondary"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            accept=".pdf,.docx,.doc,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword,text/plain"
            onChange={handleChange}
          />

          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-brand-border bg-brand-bg text-brand-text-secondary">
            <UploadCloud className="h-6 w-6" />
          </div>

          <h4 className="font-display text-sm font-medium tracking-tight text-brand-black">
            Drag & drop file here, or <span className="underline font-semibold text-brand-black hover:text-brand-hover">browse files</span>
          </h4>
          <p className="mt-1 text-xs text-brand-text-secondary">
            Supports PDF, DOCX, and TXT (up to 10MB)
          </p>

          {error && (
            <div className="mt-4 flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-xs text-red-600">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>
      ) : (
        /* Selected File Display */
        <div className="relative flex items-center justify-between rounded-2xl border border-brand-border bg-brand-card p-4 shadow-sm transition-all hover:border-brand-text-secondary">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand-border bg-brand-bg text-brand-black">
              <FileText className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="truncate font-display text-sm font-medium tracking-tight text-brand-black">
                {selectedFile.name}
              </h4>
              <p className="font-mono text-[10px] text-brand-text-secondary">
                {formatSize(selectedFile.size)} • File validated
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
            <button
              onClick={clearFile}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-brand-border text-brand-text-secondary transition-all hover:bg-brand-bg hover:text-red-600 cursor-pointer"
              title="Remove file"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
