import {
  FileText,
  BriefcaseBusiness,
  Target,
  TrendingUp,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  Code2,
} from "lucide-react";

import StatCard from "../components/StatCard";
import UploadCard from "../components/UploadCard";

function Dashboard() {
  const stats = [
    {
      title: "Resume Score",
      value: "85/100",
      description: "Your resume quality score",
      icon: FileText,
      color: "bg-blue-500/10 text-blue-400",
    },
    {
      title: "Jobs Matched",
      value: "12",
      description: "Matching jobs found",
      icon: BriefcaseBusiness,
      color: "bg-violet-500/10 text-violet-400",
    },
    {
      title: "Avg. Match Score",
      value: "78%",
      description: "Across analyzed jobs",
      icon: Target,
      color: "bg-emerald-500/10 text-emerald-400",
    },
    {
      title: "Skills Identified",
      value: "16",
      description: "Skills found in your resume",
      icon: TrendingUp,
      color: "bg-amber-500/10 text-amber-400",
    },
  ];

  const recentAnalyses = [
    {
      role: "Frontend Developer",
      company: "Tech Solutions",
      score: 87,
      date: "Today",
    },
    {
      role: "Full Stack Developer",
      company: "Startup Company",
      score: 76,
      date: "Yesterday",
    },
    {
      role: "React Developer",
      company: "Digital Agency",
      score: 92,
      date: "2 days ago",
    },
  ];

  const skills = [
    { name: "React.js", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "Node.js", level: 70 },
    { name: "MongoDB", level: 75 },
    { name: "CSS / Tailwind", level: 88 },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome back, Abhishek 👋
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Here's what's happening with your career today.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5">
          <p className="text-xs text-slate-500">
            Today's date
          </p>

          <p className="mt-1 text-sm font-medium text-white">
            November 27, 2026
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </section>

      {/* Upload and tips */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <UploadCard />
        </div>

        {/* AI Tip */}
        <div className="flex flex-col rounded-2xl border border-white/10 bg-[#111a2c] p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
            <CircleAlert size={22} />
          </div>

          <h3 className="mt-4 text-lg font-semibold text-white">
            Resume Improvement Tip
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-400">
            Add measurable achievements to your projects.
            Mention technologies used, features built and
            results achieved to improve your resume.
          </p>

          <div className="mt-auto pt-5">
            <button className="flex items-center gap-2 text-sm font-medium text-blue-400 transition hover:text-blue-300">
              View improvement tips
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Bottom sections */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Recent analysis */}
        <div className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Recent Analysis
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Your recently analyzed jobs
              </p>
            </div>

            <button className="text-sm text-blue-400 hover:text-blue-300">
              View all
            </button>
          </div>

          <div className="mt-6 space-y-4">
            {recentAnalyses.map((analysis) => (
              <div
                key={analysis.role}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3 transition hover:bg-white/[0.04]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <BriefcaseBusiness size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">
                      {analysis.role}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      {analysis.company} · {analysis.date}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p
                    className={`text-sm font-bold ${
                      analysis.score >= 85
                        ? "text-emerald-400"
                        : "text-amber-400"
                    }`}
                  >
                    {analysis.score}%
                  </p>

                  <p className="text-xs text-slate-500">
                    Match
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="rounded-2xl border border-white/10 bg-[#111a2c] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">
                Skills Overview
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Skills identified from your resume
              </p>
            </div>

            <Code2 size={20} className="text-blue-400" />
          </div>

          <div className="mt-6 space-y-5">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-slate-300">
                    {skill.name}
                  </span>

                  <span className="text-xs font-medium text-slate-500">
                    {skill.level}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-emerald-500/[0.05] p-3">
            <CheckCircle2
              size={17}
              className="shrink-0 text-emerald-400"
            />

            <p className="text-xs text-slate-400">
              Keep improving your skills to increase job compatibility.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;