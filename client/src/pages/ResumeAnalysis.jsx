import { useRef, useState } from "react";

import {
  UploadCloud,
  FileText,
  X,
  Sparkles,
  BriefcaseBusiness,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

function ResumeAnalysis() {
  const fileInputRef = useRef(null);

  const [resume, setResume] = useState(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState("");

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");

    if (file.type !== "application/pdf") {
      setError("Only PDF files are supported.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    setResume(file);
  }

  function removeResume() {
    setResume(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleAnalyze() {
    if (!resume) {
      setError("Please upload your resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please enter the job description.");
      return;
    }

    setError("");

    alert(
      "Your inputs are ready! AI analysis will be connected in the backend phase."
    );
  }

  const isReady =
    resume !== null && jobDescription.trim().length > 0;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Page heading */}
      <div>
        <div className="flex items-center gap-2 text-blue-400">
          <Sparkles size={18} />

          <span className="text-sm font-medium">
            AI-Powered Resume Intelligence
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          Resume Analysis
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          Upload your resume and add a job description to discover
          how well your profile matches the role.
        </p>
      </div>

      {/* Step indicator */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/[0.05] p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
            1
          </div>

          <div>
            <p className="text-sm font-medium text-white">
              Upload Resume
            </p>

            <p className="text-xs text-slate-500">
              PDF file, maximum 5 MB
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm font-bold text-slate-300">
            2
          </div>

          <div>
            <p className="text-sm font-medium text-white">
              Add Job Description
            </p>

            <p className="text-xs text-slate-500">
              Paste the job requirements
            </p>
          </div>
        </div>
      </div>

      {/* Resume upload */}
      <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
            <FileText size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-white">
              Upload your resume
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Upload your latest resume to get started.
            </p>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        {!resume ? (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-6 flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-white/[0.02] px-5 py-12 transition hover:border-blue-500/50 hover:bg-blue-500/[0.04]"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
              <UploadCloud size={28} />
            </div>

            <p className="mt-4 text-sm font-semibold text-white">
              Click to browse your files
            </p>

            <p className="mt-2 text-xs text-slate-500">
              PDF only · Maximum file size 5 MB
            </p>
          </button>
        ) : (
          <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                <FileText size={20} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">
                  {resume.name}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {(resume.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={removeResume}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Remove resume"
            >
              <X size={18} />
            </button>
          </div>
        )}
      </section>

      {/* Job details */}
      <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
            <BriefcaseBusiness size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-white">
              Target job details
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Tell us which role you want to apply for.
            </p>
          </div>
        </div>

        {/* Job title */}
        <div className="mt-6">
          <label
            htmlFor="jobTitle"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Job Title
          </label>

          <input
            id="jobTitle"
            type="text"
            value={jobTitle}
            onChange={(event) => setJobTitle(event.target.value)}
            placeholder="e.g. Frontend Developer"
            className="w-full rounded-xl border border-white/10 bg-[#0b1120] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />
        </div>

        {/* Job description */}
        <div className="mt-5">
          <label
            htmlFor="jobDescription"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Job Description
          </label>

          <textarea
            id="jobDescription"
            value={jobDescription}
            onChange={(event) => setJobDescription(event.target.value)}
            placeholder="Paste the complete job description here..."
            rows={7}
            className="w-full resize-y rounded-xl border border-white/10 bg-[#0b1120] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />

          <p className="mt-2 text-right text-xs text-slate-500">
            {jobDescription.length} characters
          </p>
        </div>
      </section>

      {/* Privacy notice */}
      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.03] p-4">
        <ShieldCheck
          size={19}
          className="mt-0.5 shrink-0 text-emerald-400"
        />

        <p className="text-xs leading-5 text-slate-400">
          Your resume contains personal information. We will
          implement secure file handling and privacy protections
          when connecting the backend.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/[0.05] p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Analyze button */}
      <button
        type="button"
        onClick={handleAnalyze}
        disabled={!isReady}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Sparkles size={18} />

        Analyze Resume with AI
      </button>

      {/* Status */}
      <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
        <CheckCircle2 size={15} className="text-emerald-400" />

        Resume and job description are required
      </div>
    </div>
  );
}

export default ResumeAnalysis;