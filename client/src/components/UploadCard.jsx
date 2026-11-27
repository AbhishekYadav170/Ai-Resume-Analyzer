import { useRef, useState } from "react";
import {
  UploadCloud,
  FileText,
  X,
  Sparkles,
} from "lucide-react";

function UploadCard() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  }

  function removeFile() {
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  return (
    <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/[0.08] to-violet-500/[0.04] p-6 sm:p-8">
      <div className="flex items-center gap-2">
        <Sparkles size={17} className="text-blue-400" />

        <span className="text-sm font-medium text-blue-400">
          AI-Powered Analysis
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-bold text-white">
        Analyze your resume
      </h2>

      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
        Upload your resume and let AI analyze your skills,
        experience and ATS compatibility.
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      {!selectedFile ? (
        <button
          onClick={() => fileInputRef.current?.click()}
          className="mt-6 flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-white/[0.02] px-5 py-10 transition hover:border-blue-500/50 hover:bg-blue-500/[0.04]"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
            <UploadCloud size={27} />
          </div>

          <p className="mt-4 text-sm font-semibold text-white">
            Click to upload your resume
          </p>

          <p className="mt-2 text-xs text-slate-500">
            PDF format · Maximum 5 MB
          </p>
        </button>
      ) : (
        <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-4">
          <div className="flex min-w-0 items-center gap-3">
            <FileText
              size={25}
              className="shrink-0 text-emerald-400"
            />

            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                {selectedFile.name}
              </p>

              <p className="text-xs text-slate-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>

          <button
            onClick={removeFile}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <button
        disabled={!selectedFile}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Sparkles size={17} />
        Analyze Resume
      </button>
    </div>
  );
}

export default UploadCard;