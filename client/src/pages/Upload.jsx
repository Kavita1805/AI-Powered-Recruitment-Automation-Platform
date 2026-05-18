import React from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Upload = () => {
  return (
    <div className="font-body-md text-body-md overflow-hidden bg-[#0b1326] text-[#dae2fd] min-h-screen">

      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-0 h-full w-[240px] bg-[#171f33] border-r border-[#424754] flex flex-col py-6 px-4 z-50">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-[#adc6ff]">
            Resume Parser
          </h1>
          <p className="text-xs uppercase tracking-wider text-[#c2c6d6]">
            ATS Engine
          </p>
        </div>
        <button className="mt-10 bg-[#adc6ff] text-[#002e6a] font-bold py-3 px-6 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <span className="material-symbols-outlined">add</span>
                New Candidate
                </button>
        <nav className="flex-1 flex flex-col gap-1">
            <Link
                to="/"
                className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors flex items-center gap-4 px-2 py-2 rounded-lg"
            >
                <span className="material-symbols-outlined">dashboard</span>
                <span className="text-sm">Dashboard</span>
            </Link>

            <Link
                to="/upload"
                className="text-[#adc6ff] font-bold border-r-2 border-[#adc6ff] bg-[#4d8eff]/10 transition-colors flex items-center gap-4 px-2 py-2 rounded-l-lg"
            >
                <span className="material-symbols-outlined">cloud_upload</span>
                <span className="text-sm">Upload</span>
            </Link>

            <Link
                to="/status"
                className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors flex items-center gap-4 px-2 py-2 rounded-lg"
            >
                <span className="material-symbols-outlined">analytics</span>
                <span className="text-sm">Status</span>
            </Link>

            <Link
                to="/candidates"
                className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors flex items-center gap-4 px-2 py-2 rounded-lg"
            >
                <span className="material-symbols-outlined">group</span>
                <span className="text-sm">Candidates</span>
            </Link>

            <Link
                to="/ai-analysis"
                className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors flex items-center gap-4 px-2 py-2 rounded-lg"
            >
                <span className="material-symbols-outlined">psychology</span>
                <span className="text-sm">AI Analysis</span>
            </Link>

            <Link
                to="/settings"
                className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors mt-auto flex items-center gap-4 px-2 py-2 rounded-lg"
            >
                <span className="material-symbols-outlined">settings</span>
                <span className="text-sm">Settings</span>
            </Link>

            </nav>

        
      </aside>

      {/* Top Navigation Bar */}
      <header className="fixed top-0 right-0 left-[240px] h-16 bg-[#0b1326] border-b border-[#424754] flex justify-between items-center px-6 z-40">
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#c2c6d6]">
            search
          </span>
          <input
            type="text"
            placeholder="Search resumes, candidates..."
            className="w-full bg-[#060e20] border border-[#424754] py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#adc6ff]/40 text-white"
          />
        </div>

        <div className="flex items-center gap-6">
          <span className="material-symbols-outlined cursor-pointer hover:text-[#adc6ff]">
            notifications
          </span>
          <span className="material-symbols-outlined cursor-pointer hover:text-[#adc6ff]">
            help_outline
          </span>

          <div className="flex items-center gap-3 border-l border-[#424754] pl-6">
            <div className="text-right">
              <p className="text-sm font-medium">Alex Rivera</p>
              <p className="text-xs text-[#c2c6d6]">
                Lead Recruiter
              </p>
            </div>
            <img
              className="w-10 h-10 rounded-full border border-[#424754] object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgZ8brLuYnJ0OUhj3l1DEckavawshNoWck5y2cfG-ukTGQA2issOwdgjjX5UFkqUb2iCSN4nvOrOkF7-XQKU1fqQZXwHuPLgvNTZiPLlkvYYItu58LhIdgoMYDag6EwX43UpSw9xiLtT26JhVwv1W-olLDOaaTHG7JCoPKs_qZ7GkTwnVT0RJhyPFCYboyngSyEbCdMou4PJX5KfkHF5hqPMDbYuWUIYHntF5eIgTd4qvzjHyVOMuvPRQX7Xaig81oiEpFPfJtZg"
              alt="Recruiter"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="ml-[240px] pt-16 h-screen overflow-y-auto bg-[#0b1326]">
        <div className="p-10 max-w-[1440px] mx-auto space-y-10">

          {/* Page Header */}
          <div>
            <h2 className="text-2xl font-semibold">
              Resume Upload
            </h2>
            <p className="text-[#c2c6d6] mt-2">
              Centralized ingestion for high-volume candidate sourcing.
            </p>
          </div>

          {/* Drag & Drop Area */}
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-8 space-y-6">

              <div className="bg-[#171f33] border-2 border-dashed border-[#424754] p-10 flex flex-col items-center justify-center min-h-[400px] hover:border-[#adc6ff]/50 transition-colors relative overflow-hidden">
                
                <div className="bg-[#4d8eff]/10 w-24 h-24 rounded-full flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-[48px] text-[#adc6ff]">
                    upload_file
                  </span>
                </div>

                <h3 className="text-lg font-semibold mb-2">
                  Drop resumes here to start parsing
                </h3>

                <p className="text-[#c2c6d6] text-center max-w-sm mb-6">
                  Support for <span className="text-[#adc6ff]">PDF, DOC, DOCX</span> formats. Maximum file size <span className="text-[#adc6ff]">25MB</span>.
                </p>

                <div className="flex gap-4">
                  <label className="bg-[#adc6ff] text-[#002e6a] font-bold py-3 px-8 hover:opacity-90 cursor-pointer rounded-lg">
                            Select Files
                            <input
                                type="file"
                                className="hidden"
                                onChange={handleUpload}
                            />

                            </label>
                  <button className="border border-[#424754] py-3 px-8 hover:bg-[#222a3d]">
                    Import from LinkedIn
                  </button>
                </div>
              </div>

            </div>

            {/* Queue Panel */}
            <div className="col-span-12 lg:col-span-4">
              <QueuePanel />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

const SidebarItem = ({ icon, label, active }) => (
  <a
    href="#"
    className={`flex items-center gap-4 px-4 py-2 ${
      active
        ? "text-[#adc6ff] font-bold border-r-2 border-[#adc6ff] bg-[#4d8eff]/10"
        : "text-[#c2c6d6] hover:bg-[#222a3d]"
    }`}
  >
    <span className="material-symbols-outlined">
      {icon}
    </span>
    {label}
  </a>
);

const QueuePanel = () => (
  <div className="bg-[#171f33] border border-[#424754] p-6 rounded-xl">
    <h4 className="text-lg font-semibold mb-4">
      Queue
    </h4>
    <p className="text-[#c2c6d6] text-sm">
      Upload queue UI here (kept structure intact).
    </p>
  </div>
);

const handleUpload = async (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const formData = new FormData();

  formData.append("resume", file);

  try {
    const res = await API.post(
      "/resume/upload",
      formData
    );

    console.log(res.data);

    alert("Resume Uploaded Successfully");
  } catch (error) {
    console.log(error);

    alert("Upload Failed");
  }
};

export default Upload;