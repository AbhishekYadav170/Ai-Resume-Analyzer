// import { useRef, useState } from "react";
// import * as pdfjsLib from "pdfjs-dist";
// import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

// import {
//   UploadCloud,
//   FileText,
//   X,
//   Sparkles,
//   BriefcaseBusiness,
//   ShieldCheck,
//   CheckCircle2,
//   AlertCircle,
//   Target,
//   TrendingUp,
//   Lightbulb,
// } from "lucide-react";

// // PDF.js worker configuration
// pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

// // Skills database
// const SKILLS_DATABASE = [
//   "HTML",
//   "CSS",
//   "JavaScript",
//   "TypeScript",
//   "React",
//   "Next.js",
//   "Tailwind CSS",
//   "Bootstrap",
//   "Node.js",
//   "Express.js",
//   "MongoDB",
//   "MySQL",
//   "PostgreSQL",
//   "SQL",
//   "Git",
//   "GitHub",
//   "REST API",
//   "Redux",
//   "Python",
//   "Java",
//   "C++",
//   "Docker",
//   "AWS",
//   "Firebase",
//   "Figma",
// ];

// function normalizeText(text) {
//   return text.toLowerCase().replace(/\s+/g, " ").trim();
// }

// function findSkills(text) {
//   const normalizedText = normalizeText(text);

//   return SKILLS_DATABASE.filter((skill) => {
//     const normalizedSkill = normalizeText(skill);

//     const escapedSkill = normalizedSkill.replace(
//       /[.*+?^${}()|[\]\\]/g,
//       "\\$&"
//     );

//     const pattern = new RegExp(
//       `\\b${escapedSkill}\\b`,
//       "i"
//     );

//     return pattern.test(normalizedText);
//   });
// }

// // Extract text from PDF
// async function extractPdfText(file) {
//   const arrayBuffer = await file.arrayBuffer();

//   const pdf = await pdfjsLib.getDocument({
//     data: arrayBuffer,
//   }).promise;

//   let fullText = "";

//   for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
//     const page = await pdf.getPage(pageNumber);

//     const textContent = await page.getTextContent();

//     const pageText = textContent.items
//       .map((item) => {
//         return "str" in item ? item.str : "";
//       })
//       .join(" ");

//     fullText += pageText + "\n";
//   }

//   return fullText;
// }

// // Analyze resume and job description
// // function analyzeResume(resumeText, jobDescription) {
// //   const resumeSkills = findSkills(resumeText);
// //   const jobSkills = findSkills(jobDescription);

// //   const matchedSkills = jobSkills.filter((skill =>
// //     resumeSkills.includes(skill)
// //   ));

// //   const missingSkills = jobSkills.filter((skill =>
// //     !resumeSkills.includes(skill)
// //   ));

// //   const matchScore =
// //     jobSkills.length > 0
// //       ? Math.round(
// //           (matchedSkills.length / jobSkills.length) * 100
// //         )
// //       : 0;

// //   const suggestions = [];

// //   if (missingSkills.length > 0) {
// //     suggestions.push(
// //       `Consider learning or adding relevant experience with: ${missingSkills.join(", ")}.`
// //     );
// //   }

// //   if (resumeText.length < 500) {
// //     suggestions.push(
// //       "Your resume contains limited text. Consider adding more details about projects, skills and experience."
// //     );
// //   }

// //   if (!/project/i.test(resumeText)) {
// //     suggestions.push(
// //       "Add a Projects section to showcase practical work and demonstrate your technical skills."
// //     );
// //   }

// //   if (!/\b\d+%|\b\d+\s*(users|projects|clients|features)\b/i.test(resumeText)) {
// //     suggestions.push(
// //       "Add measurable achievements, such as the number of features developed, users served or performance improvements."
// //     );
// //   }

// //   if (suggestions.length === 0) {
// //     suggestions.push(
// //       "Your resume contains the key skills identified in this job description. Tailor your project descriptions to this specific role."
// //     );
// //   }

// //   return {
// //     resumeSkills,
// //     jobSkills,
// //     matchedSkills,
// //     missingSkills,
// //     matchScore,
// //     suggestions,
// //     resumeText,
// //   };
// // }

// function analyzeResume(resumeText, jobDescription) {
//   const resumeSkills = findSkills(resumeText);
//   const jobSkills = findSkills(jobDescription);

//   // 1. Technical Skills Match (60%)
//   const matchedSkills = jobSkills.filter((skill) =>
//     resumeSkills.includes(skill)
//   );

//   const missingSkills = jobSkills.filter((skill) =>
//     !resumeSkills.includes(skill)
//   );

//   const skillScore =
//     jobSkills.length > 0
//       ? (matchedSkills.length / jobSkills.length) * 100
//       : 0;

//   // 2. Projects Score (15%)
//   const projectKeywords = [
//     "project",
//     "projects",
//     "developed",
//     "built",
//     "application",
//   ];

//   const hasProjects = projectKeywords.some((keyword =>
//     normalizeText(resumeText).includes(keyword)
//   ));

//   const projectScore = hasProjects ? 100 : 0;

//   // 3. Experience Score (15%)
//   const experienceKeywords = [
//     "experience",
//     "internship",
//     "intern",
//     "employment",
//     "worked",
//   ];

//   const hasExperience = experienceKeywords.some((keyword =>
//     normalizeText(resumeText).includes(keyword)
//   ));

//   const experienceScore = hasExperience ? 100 : 0;

//   // 4. Resume Quality Score (10%)
//   let qualityScore = 0;

//   if (resumeText.length >= 500) {
//     qualityScore += 25;
//   }

//   if (resumeText.length >= 1000) {
//     qualityScore += 25;
//   }

//   if (/education/i.test(resumeText)) {
//     qualityScore += 25;
//   }

//   if (/skills/i.test(resumeText)) {
//     qualityScore += 25;
//   }

//   // Weighted total score
//   const totalScore = Math.round(
//     skillScore * 0.60 +
//     projectScore * 0.15 +
//     experienceScore * 0.15 +
//     qualityScore * 0.10
//   );

//   // Improvement suggestions
//   const suggestions = [];

//   if (missingSkills.length > 0) {
//     suggestions.push(
//       `Consider learning or highlighting these relevant skills: ${missingSkills.join(", ")}.`
//     );
//   }

//   if (!hasProjects) {
//     suggestions.push(
//       "Add a Projects section with your personal or academic projects."
//     );
//   }

//   if (!hasExperience) {
//     suggestions.push(
//       "Add internship, freelance, volunteering or practical experience if you have any."
//     );
//   }

//   if (!/education/i.test(resumeText)) {
//     suggestions.push(
//       "Add an Education section with your degree and institution."
//     );
//   }

//   if (!/\b\d+%|\b\d+\s*(users|projects|clients|features)\b/i.test(resumeText)) {
//     suggestions.push(
//       "Add measurable achievements where possible, such as features built, users served or performance improvements."
//     );
//   }

//   if (suggestions.length === 0) {
//     suggestions.push(
//       "Your resume covers the detected requirements. Tailor your achievements and project descriptions to the target role."
//     );
//   }

//   return {
//     resumeSkills,
//     jobSkills,
//     matchedSkills,
//     missingSkills,

//     matchScore: totalScore,

//     scoreBreakdown: {
//       skills: Math.round(skillScore),
//       projects: projectScore,
//       experience: experienceScore,
//       quality: qualityScore,
//     },

//     hasProjects,
//     hasExperience,

//     suggestions,
//     resumeText,
//   };
// }

// function ResumeAnalysis() {
//   const fileInputRef = useRef(null);

//   const [resume, setResume] = useState(null);
//   const [jobTitle, setJobTitle] = useState("");
//   const [jobDescription, setJobDescription] = useState("");

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [analysis, setAnalysis] = useState(null);

//   // Select PDF
//   function handleFileChange(event) {
//     const file = event.target.files?.[0];

//     if (!file) return;

//     setError("");
//     setAnalysis(null);

//     if (file.type !== "application/pdf") {
//       setError("Only PDF files are supported.");

//       event.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       setError("File size must be less than 5 MB.");

//       event.target.value = "";
//       return;
//     }

//     setResume(file);
//   }

//   // Remove PDF
//   function removeResume() {
//     setResume(null);
//     setAnalysis(null);
//     setError("");

//     if (fileInputRef.current) {
//       fileInputRef.current.value = "";
//     }
//   }

//   // Run analysis
//   async function handleAnalyze() {
//     if (!resume) {
//       setError("Please upload your resume first.");
//       return;
//     }

//     if (!jobDescription.trim()) {
//       setError("Please enter the job description.");
//       return;
//     }

//     setError("");
//     setAnalysis(null);
//     setLoading(true);

//     try {
//       // Step 1: Extract PDF text
//       const resumeText = await extractPdfText(resume);

//       if (!resumeText.trim()) {
//         throw new Error(
//           "No readable text found in PDF. Your PDF may be scanned or image-based."
//         );
//       }

//       // Step 2: Compare resume with JD
//       const result = analyzeResume(
//         resumeText,
//         jobDescription
//       );

//       // Step 3: Store results
//       setAnalysis(result);
//     } catch (err) {
//       console.error("Resume analysis error:", err);

//       setError(
//         err.message || "Unable to analyze your resume."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   const isReady =
//     resume !== null &&
//     jobDescription.trim().length > 0;

//   return (
//     <div className="mx-auto max-w-5xl space-y-8">

//       {/* Heading */}
//       <div>
//         <div className="flex items-center gap-2 text-blue-400">
//           <Sparkles size={18} />

//           <span className="text-sm font-medium">
//             Resume Intelligence
//           </span>
//         </div>

//         <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
//           Resume Analysis
//         </h1>

//         <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
//           Upload your resume and add a job description to
//           discover how well your profile matches the role.
//         </p>
//       </div>

//       {/* Steps */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//         <div className="flex items-center gap-3 rounded-xl border border-blue-500/20 bg-blue-500/[0.05] p-4">
//           <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
//             1
//           </div>

//           <div>
//             <p className="text-sm font-medium text-white">
//               Upload Resume
//             </p>

//             <p className="text-xs text-slate-500">
//               PDF file, maximum 5 MB
//             </p>
//           </div>
//         </div>

//         <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4">
//           <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-sm font-bold text-slate-300">
//             2
//           </div>

//           <div>
//             <p className="text-sm font-medium text-white">
//               Add Job Description
//             </p>

//             <p className="text-xs text-slate-500">
//               Paste job requirements
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Upload section */}
//       <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-7">
//         <div className="flex items-center gap-3">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
//             <FileText size={20} />
//           </div>

//           <div>
//             <h2 className="font-semibold text-white">
//               Upload your resume
//             </h2>

//             <p className="mt-1 text-xs text-slate-500">
//               Upload your latest resume.
//             </p>
//           </div>
//         </div>

//         <input
//           ref={fileInputRef}
//           type="file"
//           accept=".pdf,application/pdf"
//           onChange={handleFileChange}
//           className="hidden"
//         />

//         {!resume ? (
//           <button
//             type="button"
//             onClick={() => fileInputRef.current?.click()}
//             className="mt-6 flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/15 bg-white/[0.02] px-5 py-12 transition hover:border-blue-500/50 hover:bg-blue-500/[0.04]"
//           >
//             <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
//               <UploadCloud size={28} />
//             </div>

//             <p className="mt-4 text-sm font-semibold text-white">
//               Click to browse your files
//             </p>

//             <p className="mt-2 text-xs text-slate-500">
//               PDF only · Maximum file size 5 MB
//             </p>
//           </button>
//         ) : (
//           <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-4">
//             <div className="flex min-w-0 items-center gap-3">
//               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
//                 <FileText size={20} />
//               </div>

//               <div className="min-w-0">
//                 <p className="truncate text-sm font-medium text-white">
//                   {resume.name}
//                 </p>

//                 <p className="mt-1 text-xs text-slate-500">
//                   {(resume.size / 1024 / 1024).toFixed(2)} MB
//                 </p>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={removeResume}
//               className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
//               aria-label="Remove resume"
//             >
//               <X size={18} />
//             </button>
//           </div>
//         )}
//       </section>

//       {/* Job details */}
//       <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-7">
//         <div className="flex items-center gap-3">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
//             <BriefcaseBusiness size={20} />
//           </div>

//           <div>
//             <h2 className="font-semibold text-white">
//               Target job details
//             </h2>

//             <p className="mt-1 text-xs text-slate-500">
//               Enter the role you want to apply for.
//             </p>
//           </div>
//         </div>

//         {/* Job Title */}
//         <div className="mt-6">
//           <label
//             htmlFor="jobTitle"
//             className="mb-2 block text-sm font-medium text-slate-300"
//           >
//             Job Title
//           </label>

//           <input
//             id="jobTitle"
//             type="text"
//             value={jobTitle}
//             onChange={(event) => {
//               setJobTitle(event.target.value);
//               setAnalysis(null);
//             }}
//             placeholder="e.g. Frontend Developer"
//             className="w-full rounded-xl border border-white/10 bg-[#0b1120] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
//           />
//         </div>

//         {/* Job Description */}
//         <div className="mt-5">
//           <label
//             htmlFor="jobDescription"
//             className="mb-2 block text-sm font-medium text-slate-300"
//           >
//             Job Description
//           </label>

//           <textarea
//             id="jobDescription"
//             value={jobDescription}
//             onChange={(event) => {
//               setJobDescription(event.target.value);
//               setAnalysis(null);
//             }}
//             placeholder="Paste the complete job description here..."
//             rows={7}
//             className="w-full resize-y rounded-xl border border-white/10 bg-[#0b1120] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
//           />

//           <p className="mt-2 text-right text-xs text-slate-500">
//             {jobDescription.length} characters
//           </p>
//         </div>
//       </section>

//       {/* Privacy note */}
//       <div className="flex items-start gap-3 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.03] p-4">
//         <ShieldCheck
//           size={19}
//           className="mt-0.5 shrink-0 text-emerald-400"
//         />

//         <p className="text-xs leading-5 text-slate-400">
//           PDF text is currently processed in your browser.
//           Backend security and privacy controls will be added
//           in the backend development phase.
//         </p>
//       </div>

//       {/* Error message */}
//       {error && (
//         <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.05] p-4">
//           <AlertCircle
//             size={18}
//             className="mt-0.5 shrink-0 text-red-400"
//           />

//           <p className="text-sm text-red-400">
//             {error}
//           </p>
//         </div>
//       )}

//       {/* Analyze button */}
//       <button
//         type="button"
//         onClick={handleAnalyze}
//         disabled={!isReady || loading}
//         className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
//       >
//         {loading ? (
//           <>
//             <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

//             Extracting and analyzing...
//           </>
//         ) : (
//           <>
//             <Sparkles size={18} />

//             Analyze Resume
//           </>
//         )}
//       </button>

//       {/* Results */}
//       {analysis && (
//         <AnalysisResults
//           analysis={analysis}
//           jobTitle={jobTitle}
//         />
//       )}
//     </div>
//   );
// }

// // Results component
// function AnalysisResults({ analysis, jobTitle }) {
//   const {
//     resumeSkills,
//     jobSkills,
//     matchedSkills,
//     missingSkills,
//     matchScore,
//     suggestions,
//   } = analysis;

//   return (
//     <div className="space-y-6">

//       {/* Result heading */}
//       <div className="flex items-center gap-2">
//         <CheckCircle2 className="text-emerald-400" size={20} />

//         <h2 className="text-xl font-bold text-white">
//           Analysis Results
//         </h2>
//       </div>

//       {/* Score card */}
//       <section className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/[0.08] to-violet-500/[0.05] p-6">
//         <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <p className="text-sm text-slate-400">
//               Job Compatibility
//             </p>

//             <h3 className="mt-2 text-4xl font-bold text-white">
//               {matchScore}%
//             </h3>

//             <p className="mt-2 text-sm text-slate-400">
//               {jobTitle || "Target Role"}
//             </p>
//           </div>

//           <div className="flex h-28 w-28 items-center justify-center rounded-full border-8 border-blue-500/20">
//             <span className="text-2xl font-bold text-blue-400">
//               {matchScore}%
//             </span>
//           </div>
//         </div>

//         <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
//           <div
//             className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-1000"
//             style={{ width: `${matchScore}%` }}
//           />
//         </div>

//         <p className="mt-3 text-xs leading-5 text-slate-500">
//           This is a keyword-based estimate, not an official ATS score
//           or an AI evaluation.
//         </p>
//       </section>

//       {/* Statistics */}
//       <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//         <ResultStat
//           title="Resume Skills"
//           value={resumeSkills.length}
//           icon={<FileText size={19} />}
//           color="blue"
//         />

//         <ResultStat
//           title="Matched Skills"
//           value={matchedSkills.length}
//           icon={<Target size={19} />}
//           color="green"
//         />

//         <ResultStat
//           title="Missing Skills"
//           value={missingSkills.length}
//           icon={<TrendingUp size={19} />}
//           color="amber"
//         />
//       </div>

//       {/* Matched Skills */}
//       <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">
//         <h3 className="flex items-center gap-2 font-semibold text-white">
//           <CheckCircle2 size={19} className="text-emerald-400" />

//           Matching Skills
//         </h3>

//         <p className="mt-2 text-sm text-slate-400">
//           Skills found in both your resume and the job description.
//         </p>

//         <div className="mt-4 flex flex-wrap gap-2">
//           {matchedSkills.length > 0 ? (
//             matchedSkills.map((skill) => (
//               <span
//                 key={skill}
//                 className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.08] px-3 py-2 text-xs font-medium text-emerald-400"
//               >
//                 {skill}
//               </span>
//             ))
//           ) : (
//             <p className="text-sm text-slate-500">
//               No matching skills detected.
//             </p>
//           )}
//         </div>
//       </section>

//       {/* Missing Skills */}
//       <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">
//         <h3 className="flex items-center gap-2 font-semibold text-white">
//           <AlertCircle size={19} className="text-amber-400" />

//           Missing Skills
//         </h3>

//         <p className="mt-2 text-sm text-slate-400">
//           Job description skills not detected in your resume.
//         </p>

//         <div className="mt-4 flex flex-wrap gap-2">
//           {missingSkills.length > 0 ? (
//             missingSkills.map((skill) => (
//               <span
//                 key={skill}
//                 className="rounded-lg border border-amber-500/20 bg-amber-500/[0.08] px-3 py-2 text-xs font-medium text-amber-400"
//               >
//                 {skill}
//               </span>
//             ))
//           ) : (
//             <p className="text-sm text-emerald-400">
//               All detected job skills are present in your resume!
//             </p>
//           )}
//         </div>
//       </section>

//       {/* Resume skills */}
//       <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">
//         <h3 className="font-semibold text-white">
//           Skills Detected in Resume
//         </h3>

//         <div className="mt-4 flex flex-wrap gap-2">
//           {resumeSkills.length > 0 ? (
//             resumeSkills.map((skill) => (
//               <span
//                 key={skill}
//                 className="rounded-lg border border-blue-500/20 bg-blue-500/[0.08] px-3 py-2 text-xs font-medium text-blue-400"
//               >
//                 {skill}
//               </span>
//             ))
//           ) : (
//             <p className="text-sm text-slate-500">
//               No skills detected from our current keyword database.
//             </p>
//           )}
//         </div>
//       </section>

//       {/* Suggestions */}
//       <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">
//         <h3 className="flex items-center gap-2 font-semibold text-white">
//           <Lightbulb size={19} className="text-amber-400" />

//           Resume Improvement Suggestions
//         </h3>

//         <div className="mt-4 space-y-3">
//           {suggestions.map((suggestion, index) => (
//             <div
//               key={index}
//               className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4"
//             >
//               <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-xs font-bold text-amber-400">
//                 {index + 1}
//               </div>

//               <p className="text-sm leading-6 text-slate-400">
//                 {suggestion}
//               </p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Method disclaimer */}
//       <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
//         <p className="text-xs leading-5 text-slate-500">
//           Analysis uses keyword matching against a predefined skills
//           database. It may miss synonyms, skills expressed differently,
//           or context. A skill marked missing may still be present in
//           your actual experience. AI-powered contextual analysis will
//           be added in a later version.
//         </p>
//       </div>
//     </div>
//   );
// }

// // Small reusable statistic card
// function ResultStat({ title, value, icon, color }) {
//   const colorClasses = {
//     blue: "bg-blue-500/10 text-blue-400",
//     green: "bg-emerald-500/10 text-emerald-400",
//     amber: "bg-amber-500/10 text-amber-400",
//   };

//   return (
//     <div className="rounded-2xl border border-white/10 bg-[#111a2c] p-5">
//       <div className="flex items-center justify-between">
//         <p className="text-sm text-slate-400">{title}</p>

//         <div className={`rounded-lg p-2 ${colorClasses[color]}`}>
//           {icon}
//         </div>
//       </div>

//       <p className="mt-3 text-3xl font-bold text-white">
//         {value}
//       </p>
//     </div>
//   );
// }

// export default ResumeAnalysis;






import { useRef, useState } from "react";

import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

import {
  UploadCloud,
  FileText,
  X,
  Sparkles,
  BriefcaseBusiness,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Target,
  TrendingUp,
  Lightbulb,
} from "lucide-react";

// PDF.js worker configuration
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

// --------------------------------------------------
// 1. SKILLS DATABASE
// --------------------------------------------------

const SKILLS_DATABASE = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Bootstrap",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "SQL",
  "Git",
  "GitHub",
  "REST API",
  "Redux",
  "Python",
  "Java",
  "C++",
  "Docker",
  "AWS",
  "Firebase",
  "Figma",
];

// --------------------------------------------------
// 2. TEXT NORMALIZATION
// --------------------------------------------------

function normalizeText(text) {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

// --------------------------------------------------
// 3. SKILL DETECTION
// --------------------------------------------------

function findSkills(text) {
  const normalizedText = normalizeText(text);

  return SKILLS_DATABASE.filter((skill) => {
    const normalizedSkill = normalizeText(skill);

    const escapedSkill = normalizedSkill.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const pattern = new RegExp(
      `\\b${escapedSkill}\\b`,
      "i"
    );

    return pattern.test(normalizedText);
  });
}

// --------------------------------------------------
// 4. PDF TEXT EXTRACTION
// --------------------------------------------------

async function extractPdfText(file) {
  const arrayBuffer = await file.arrayBuffer();

  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer,
  }).promise;

  let fullText = "";

  for (
    let pageNumber = 1;
    pageNumber <= pdf.numPages;
    pageNumber++
  ) {
    const page = await pdf.getPage(pageNumber);

    const textContent = await page.getTextContent();

    const pageText = textContent.items
      .map((item) => {
        return "str" in item ? item.str : "";
      })
      .join(" ");

    fullText += pageText + "\n";
  }

  return fullText;
}

// --------------------------------------------------
// 5. RESUME ANALYSIS ENGINE
// --------------------------------------------------

function analyzeResume(resumeText, jobDescription) {
  const normalizedResume = normalizeText(resumeText);

  // Extract skills
  const resumeSkills = findSkills(resumeText);
  const jobSkills = findSkills(jobDescription);

  // Matching skills
  const matchedSkills = jobSkills.filter((skill) =>
    resumeSkills.includes(skill)
  );

  // Missing skills
  const missingSkills = jobSkills.filter((skill) =>
    !resumeSkills.includes(skill)
  );

  // -----------------------------------------------
  // CATEGORY 1: TECHNICAL SKILLS (60%)
  // -----------------------------------------------

  const skillScore =
    jobSkills.length > 0
      ? (matchedSkills.length / jobSkills.length) * 100
      : 0;

  // -----------------------------------------------
  // CATEGORY 2: PROJECTS (15%)
  // -----------------------------------------------

  const projectKeywords = [
    "project",
    "projects",
    "developed",
    "built",
    "application",
    "web application",
  ];

  const hasProjects = projectKeywords.some((keyword) =>
    normalizedResume.includes(keyword)
  );

  const projectScore = hasProjects ? 100 : 0;

  // -----------------------------------------------
  // CATEGORY 3: EXPERIENCE (15%)
  // -----------------------------------------------

  const experienceKeywords = [
    "experience",
    "internship",
    "intern",
    "employment",
    "worked",
    "professional experience",
  ];

  const hasExperience = experienceKeywords.some((keyword) =>
    normalizedResume.includes(keyword)
  );

  const experienceScore = hasExperience ? 100 : 0;

  // -----------------------------------------------
  // CATEGORY 4: RESUME QUALITY (10%)
  // -----------------------------------------------

  let qualityScore = 0;

  // Resume has sufficient content
  if (resumeText.length >= 500) {
    qualityScore += 25;
  }

  // Resume has detailed content
  if (resumeText.length >= 1000) {
    qualityScore += 25;
  }

  // Education section exists
  if (/education/i.test(resumeText)) {
    qualityScore += 25;
  }

  // Skills section exists
  if (/skills/i.test(resumeText)) {
    qualityScore += 25;
  }

  // -----------------------------------------------
  // 6. WEIGHTED TOTAL SCORE
  // -----------------------------------------------

  const totalScore = Math.round(
    skillScore * 0.60 +
      projectScore * 0.15 +
      experienceScore * 0.15 +
      qualityScore * 0.10
  );

  // -----------------------------------------------
  // 7. IMPROVEMENT SUGGESTIONS
  // -----------------------------------------------

  const suggestions = [];

  // Missing skills
  if (missingSkills.length > 0) {
    suggestions.push(
      `Consider learning or highlighting these relevant skills: ${missingSkills.join(", ")}.`
    );
  }

  // Projects
  if (!hasProjects) {
    suggestions.push(
      "Add a Projects section with personal, academic or professional projects."
    );
  }

  // Experience
  if (!hasExperience) {
    suggestions.push(
      "Add internship, freelance, volunteering or practical experience if available."
    );
  }

  // Education
  if (!/education/i.test(resumeText)) {
    suggestions.push(
      "Add an Education section with your degree, institution and graduation year."
    );
  }

  // Achievements
  const hasAchievements =
    /\b\d+%|\b\d+\s*(users|projects|clients|features)\b/i.test(
      resumeText
    );

  if (!hasAchievements) {
    suggestions.push(
      "Add measurable achievements, such as features developed, users served or performance improvements."
    );
  }

  // General suggestion
  if (suggestions.length === 0) {
    suggestions.push(
      "Your resume covers the detected requirements. Tailor your project descriptions and achievements to the target role."
    );
  }

  // -----------------------------------------------
  // 8. RETURN ANALYSIS RESULT
  // -----------------------------------------------

  return {
    resumeSkills,
    jobSkills,
    matchedSkills,
    missingSkills,

    matchScore: totalScore,

    scoreBreakdown: {
      skills: Math.round(skillScore),
      projects: projectScore,
      experience: experienceScore,
      quality: qualityScore,
    },

    hasProjects,
    hasExperience,

    suggestions,
    resumeText,
  };
}

// --------------------------------------------------
// 9. MAIN RESUME ANALYSIS COMPONENT
// --------------------------------------------------

function ResumeAnalysis() {
  const fileInputRef = useRef(null);

  const [resume, setResume] = useState(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  // -----------------------------------------------
  // FILE UPLOAD
  // -----------------------------------------------

  function handleFileChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setAnalysis(null);

    // Validate PDF type
    if (file.type !== "application/pdf") {
      setError("Only PDF files are supported.");

      event.target.value = "";
      return;
    }

    // Validate size: maximum 5 MB
    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");

      event.target.value = "";
      return;
    }

    setResume(file);
  }

  // -----------------------------------------------
  // REMOVE UPLOADED PDF
  // -----------------------------------------------

  function removeResume() {
    setResume(null);
    setAnalysis(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  // -----------------------------------------------
  // ANALYZE RESUME
  // -----------------------------------------------

  async function handleAnalyze() {
    // Resume validation
    if (!resume) {
      setError("Please upload your resume first.");
      return;
    }

    // JD validation
    if (!jobDescription.trim()) {
      setError("Please enter the job description.");
      return;
    }

    setError("");
    setAnalysis(null);
    setLoading(true);

    try {
      // STEP 1: Extract PDF text
      const resumeText = await extractPdfText(resume);

      if (!resumeText.trim()) {
        throw new Error(
          "No readable text found. Your PDF may be scanned or image-based."
        );
      }

      // STEP 2: Detect skills from JD
      const detectedJobSkills = findSkills(jobDescription);

      // STEP 3: Validate JD contains technical skills
      if (detectedJobSkills.length === 0) {
        throw new Error(
          "No technical skills detected in the job description. Please paste a detailed JD containing skills like React, JavaScript, Node.js, MongoDB, etc."
        );
      }

      // STEP 4: Analyze resume
      const result = analyzeResume(
        resumeText,
        jobDescription
      );

      // STEP 5: Save results
      setAnalysis(result);
    } catch (err) {
      console.error("Resume analysis error:", err);

      setError(
        err.message || "Unable to analyze your resume."
      );
    } finally {
      setLoading(false);
    }
  }

  const isReady =
    resume !== null &&
    jobDescription.trim().length > 0;

  // -----------------------------------------------
  // MAIN UI
  // -----------------------------------------------

  return (
    <div className="mx-auto max-w-5xl space-y-8">

      {/* Heading */}
      <div>
        <div className="flex items-center gap-2 text-blue-400">
          <Sparkles size={18} />

          <span className="text-sm font-medium">
            Resume Intelligence
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          Resume Analysis
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          Upload your resume and add a job description to
          discover how well your profile matches the role.
        </p>
      </div>

      {/* Steps */}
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
              Paste job requirements
            </p>
          </div>
        </div>
      </div>

      {/* ------------------------------------------ */}
      {/* RESUME UPLOAD SECTION */}
      {/* ------------------------------------------ */}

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
              Upload your latest resume.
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

      {/* ------------------------------------------ */}
      {/* JOB DETAILS */}
      {/* ------------------------------------------ */}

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
              Enter the role you want to apply for.
            </p>
          </div>
        </div>

        {/* Job Title */}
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
            onChange={(event) => {
              setJobTitle(event.target.value);
              setAnalysis(null);
              setError("");
            }}
            placeholder="e.g. Frontend Developer"
            className="w-full rounded-xl border border-white/10 bg-[#0b1120] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />
        </div>

        {/* Job Description */}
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
            onChange={(event) => {
              setJobDescription(event.target.value);
              setAnalysis(null);
              setError("");
            }}
            placeholder="Paste the complete job description here..."
            rows={7}
            className="w-full resize-y rounded-xl border border-white/10 bg-[#0b1120] px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
          />

          <p className="mt-2 text-right text-xs text-slate-500">
            {jobDescription.length} characters
          </p>
        </div>
      </section>

      {/* ------------------------------------------ */}
      {/* PRIVACY NOTICE */}
      {/* ------------------------------------------ */}

      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.03] p-4">
        <ShieldCheck
          size={19}
          className="mt-0.5 shrink-0 text-emerald-400"
        />

        <p className="text-xs leading-5 text-slate-400">
          PDF text is currently processed in your browser.
          Backend security and privacy controls will be
          added in the backend development phase.
        </p>
      </div>

      {/* ------------------------------------------ */}
      {/* ERROR MESSAGE */}
      {/* ------------------------------------------ */}

      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/[0.05] p-4">
          <AlertCircle
            size={18}
            className="mt-0.5 shrink-0 text-red-400"
          />

          <p className="text-sm leading-6 text-red-400">
            {error}
          </p>
        </div>
      )}

      {/* ------------------------------------------ */}
      {/* ANALYZE BUTTON */}
      {/* ------------------------------------------ */}

      <button
        type="button"
        onClick={handleAnalyze}
        disabled={!isReady || loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? (
          <>
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

            Extracting and analyzing...
          </>
        ) : (
          <>
            <Sparkles size={18} />

            Analyze Resume
          </>
        )}
      </button>

      {/* ------------------------------------------ */}
      {/* ANALYSIS RESULTS */}
      {/* ------------------------------------------ */}

      {analysis && (
        <AnalysisResults
          analysis={analysis}
          jobTitle={jobTitle}
        />
      )}
    </div>
  );
}

// --------------------------------------------------
// 10. ANALYSIS RESULTS COMPONENT
// --------------------------------------------------

function AnalysisResults({ analysis, jobTitle }) {
  const {
    resumeSkills,
    jobSkills,
    matchedSkills,
    missingSkills,
    matchScore,
    scoreBreakdown,
    suggestions,
  } = analysis;

  return (
    <div className="space-y-6">

      {/* Results Heading */}
      <div className="flex items-center gap-2">
        <CheckCircle2 className="text-emerald-400" size={20} />

        <h2 className="text-xl font-bold text-white">
          Analysis Results
        </h2>
      </div>

      {/* ------------------------------------------ */}
      {/* MAIN SCORE CARD */}
      {/* ------------------------------------------ */}

      <section className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/[0.08] to-violet-500/[0.05] p-6">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-sm text-slate-400">
              Job Compatibility
            </p>

            <h3 className="mt-2 text-4xl font-bold text-white">
              {matchScore}%
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              {jobTitle || "Target Role"}
            </p>
          </div>

          <div className="flex h-28 w-28 items-center justify-center rounded-full border-8 border-blue-500/20">
            <span className="text-2xl font-bold text-blue-400">
              {matchScore}%
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-1000"
            style={{ width: `${matchScore}%` }}
          />
        </div>

        <p className="mt-3 text-xs leading-5 text-slate-500">
          This score is based on weighted resume criteria.
          It is an estimate, not an official ATS score
          or an AI evaluation.
        </p>
      </section>

      {/* ------------------------------------------ */}
      {/* SCORE BREAKDOWN */}
      {/* ------------------------------------------ */}

      <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">

        <h3 className="font-semibold text-white">
          Score Breakdown
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Understand how your resume score is calculated.
        </p>

        <div className="mt-6 space-y-5">

          {[
            {
              label: "Technical Skills",
              score: scoreBreakdown.skills,
              weight: "60%",
              color: "bg-blue-500",
            },
            {
              label: "Projects",
              score: scoreBreakdown.projects,
              weight: "15%",
              color: "bg-violet-500",
            },
            {
              label: "Experience",
              score: scoreBreakdown.experience,
              weight: "15%",
              color: "bg-emerald-500",
            },
            {
              label: "Resume Quality",
              score: scoreBreakdown.quality,
              weight: "10%",
              color: "bg-amber-500",
            },
          ].map((item) => (
            <div key={item.label}>

              <div className="mb-2 flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-white">
                    {item.label}
                  </span>

                  <span className="ml-2 text-xs text-slate-500">
                    Weight: {item.weight}
                  </span>
                </div>

                <span className="text-sm font-semibold text-slate-300">
                  {item.score}%
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${item.color} transition-all duration-700`}
                  style={{
                    width: `${item.score}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------ */}
      {/* STATISTICS CARDS */}
      {/* ------------------------------------------ */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <ResultStat
          title="Resume Skills"
          value={resumeSkills.length}
          icon={<FileText size={19} />}
          color="blue"
        />

        <ResultStat
          title="Matched Skills"
          value={matchedSkills.length}
          icon={<Target size={19} />}
          color="green"
        />

        <ResultStat
          title="Missing Skills"
          value={missingSkills.length}
          icon={<TrendingUp size={19} />}
          color="amber"
        />
      </div>

      {/* ------------------------------------------ */}
      {/* MATCHED SKILLS */}
      {/* ------------------------------------------ */}

      <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">

        <h3 className="flex items-center gap-2 font-semibold text-white">
          <CheckCircle2 size={19} className="text-emerald-400" />

          Matching Skills
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Skills found in both your resume and the job description.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {matchedSkills.length > 0 ? (
            matchedSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.08] px-3 py-2 text-xs font-medium text-emerald-400"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-sm text-slate-500">
              No matching skills detected.
            </p>
          )}
        </div>
      </section>

      {/* ------------------------------------------ */}
      {/* MISSING SKILLS */}
      {/* ------------------------------------------ */}

      <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">

        <h3 className="flex items-center gap-2 font-semibold text-white">
          <AlertCircle size={19} className="text-amber-400" />

          Missing Skills
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Job description skills not detected in your resume.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">

          {jobSkills.length === 0 ? (
            <p className="text-sm text-amber-400">
              No technical skills detected in the job description.
            </p>
          ) : missingSkills.length > 0 ? (
            missingSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-amber-500/20 bg-amber-500/[0.08] px-3 py-2 text-xs font-medium text-amber-400"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-sm text-emerald-400">
              All detected job skills are present in your resume!
            </p>
          )}
        </div>
      </section>

      {/* ------------------------------------------ */}
      {/* RESUME SKILLS */}
      {/* ------------------------------------------ */}

      <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">

        <h3 className="font-semibold text-white">
          Skills Detected in Resume
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Technical skills extracted from your PDF.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {resumeSkills.length > 0 ? (
            resumeSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-blue-500/20 bg-blue-500/[0.08] px-3 py-2 text-xs font-medium text-blue-400"
              >
                {skill}
              </span>
            ))
          ) : (
            <p className="text-sm text-slate-500">
              No skills detected from our current database.
            </p>
          )}
        </div>
      </section>

      {/* ------------------------------------------ */}
      {/* IMPROVEMENT SUGGESTIONS */}
      {/* ------------------------------------------ */}

      <section className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">

        <h3 className="flex items-center gap-2 font-semibold text-white">
          <Lightbulb size={19} className="text-amber-400" />

          Resume Improvement Suggestions
        </h3>

        <div className="mt-4 space-y-3">

          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-4"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-xs font-bold text-amber-400">
                {index + 1}
              </div>

              <p className="text-sm leading-6 text-slate-400">
                {suggestion}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------ */}
      {/* DISCLAIMER */}
      {/* ------------------------------------------ */}

      <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
        <p className="text-xs leading-5 text-slate-500">
          Analysis uses keyword matching and rule-based
          scoring. It may miss synonyms, context, or
          skills expressed differently. A missing skill
          does not necessarily mean you lack that skill.
          AI-powered contextual analysis will be added
          in a later version.
        </p>
      </div>
    </div>
  );
}

// --------------------------------------------------
// 11. REUSABLE STATISTIC CARD
// --------------------------------------------------

function ResultStat({ title, value, icon, color }) {
  const colorClasses = {
    blue: "bg-blue-500/10 text-blue-400",
    green: "bg-emerald-500/10 text-emerald-400",
    amber: "bg-amber-500/10 text-amber-400",
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111a2c] p-5">

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">
          {title}
        </p>

        <div className={`rounded-lg p-2 ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>

      <p className="mt-3 text-3xl font-bold text-white">
        {value}
      </p>
    </div>
  );
}

// --------------------------------------------------
// 12. EXPORT
// --------------------------------------------------

export default ResumeAnalysis;