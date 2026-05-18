import React from 'react';
import { Link } from "react-router-dom";
 // You'll need to include Tailwind CSS

const Dashboard = () => {
  return (
    <div className="flex overflow-hidden min-h-screen bg-[#0b1326] text-[#dae2fd] font-inter">
      {/* SideNavBar */}
      <aside className="w-[240px] bg-[#171f33] border-r border-[#424754] flex flex-col h-screen py-6 px-4 z-50">
        <div className="mb-10 px-2">
          <h1 className="text-4xl font-bold text-[#adc6ff] leading-tight tracking-tight">
            Resume Parser
          </h1>
          <p className="text-sm text-[#c2c6d6] opacity-70">ATS Engine</p>
        </div>

        <button className="mb-6 flex items-center justify-center gap-2 bg-[#adc6ff] text-[#002e6a] font-semibold text-lg py-2 rounded-lg hover:opacity-90 transition-opacity">
          <span className="material-symbols-outlined">add</span>
          New Candidate
        </button>

        <nav className="flex-1 flex flex-col gap-1">
          <Link
            to="/"
            className="text-[#adc6ff] font-bold border-r-2 border-[#adc6ff] bg-[#4d8eff]/10 hover:bg-[#222a3d] transition-colors flex items-center gap-4 px-2 py-2 rounded-l-lg"
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm">Dashboard</span>
          </Link>

          <Link
            to="/upload"
            className="text-[#c2c6d6] hover:bg-[#222a3d] transition-colors flex items-center gap-4 px-2 py-2 rounded-lg"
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

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* TopNavBar */}
        <header className="w-full bg-[#0b1326] border-b border-[#424754] flex justify-between items-center h-16 px-6">
          <div className="flex items-center gap-6">
            <div className="relative w-96">
              <span className="material-symbols-outlined absolute left-2 top-1/2 -translate-y-1/2 text-[#c2c6d6] text-sm">
                search
              </span>
              <input
                className="w-full bg-[#131b2e] border border-[#424754] rounded-lg pl-10 pr-2 py-1 text-sm focus:ring-2 focus:ring-[#adc6ff] outline-none text-white"
                placeholder="Search candidates or resumes..."
                type="text"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-[#c2c6d6] cursor-pointer hover:text-[#adc6ff] transition-opacity">
                notifications
              </span>
              <span className="material-symbols-outlined text-[#c2c6d6] cursor-pointer hover:text-[#adc6ff] transition-opacity">
                help_outline
              </span>
            </div>

            <div className="flex items-center gap-2 border-l border-[#424754] pl-6">
              <div className="text-right">
                <p className="text-xs font-medium text-[#dae2fd] tracking-wide">
                  Alex Mercer
                </p>
                <p className="text-[10px] text-[#c2c6d6] font-medium">
                  Senior Recruiter
                </p>
              </div>
              <img
                alt="Recruiter Profile"
                className="w-10 h-10 rounded-full border border-[#424754] object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNVWDelRDTpM0bbRvnALD4ngdyqFOKyMHEcjCU4JWo0Ib6Zeaa_i38rCDjEOIduWJT66WyLJntSPUmCZxVyXU4cHKXZ3HlnhhTvczrfBqF8Hr3X-n-Oce7PWQiJYHJqis2x6RvLHMIG_1G-wHotSV-yQFKgPvRopyjVTr3ca_W_xbImamJnEd1G46A5f6urzgGYbDYhV0gJThtT4rmRbUCmgGvPkm8OWn58CMK6hhrTg2pSaLuCnNq1yzp5XMn_K8v0oFasZjlIg"
              />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-[#0b1326] p-6">
          <div className="max-w-[1440px] mx-auto space-y-6">
            {/* Page Title & Actions */}
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-semibold text-[#dae2fd] tracking-tight">
                  System Overview
                </h2>
                <p className="text-sm text-[#c2c6d6]">
                  Real-time resume parsing engine metrics.
                </p>
              </div>

              <div className="flex gap-2">
                <button className="flex items-center gap-1 border border-[#424754] text-[#dae2fd] px-4 py-2 rounded-lg text-xs font-medium hover:bg-[#222a3d] transition-colors">
                  <span className="material-symbols-outlined text-sm">
                    upload_file
                  </span>
                  Upload Resume
                </button>
                <button className="flex items-center gap-1 bg-[#4d8eff] text-[#00285d] px-4 py-2 rounded-lg text-xs font-medium hover:opacity-90 transition-opacity">
                  <span className="material-symbols-outlined text-sm">
                    person_add
                  </span>
                  New Candidate
                </button>
              </div>
            </div>

            {/* Stats Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Stat Card 1 */}
              <div className="bg-[#171f33] border border-[#424754] p-4 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <span className="material-symbols-outlined text-[#adc6ff] bg-[#adc6ff]/10 p-1 rounded-lg">
                    description
                  </span>
                  <span className="text-[10px] text-[#c2c6d6] font-medium">
                    +12% vs LW
                  </span>
                </div>
                <p className="text-[#c2c6d6] text-xs font-medium tracking-wide">
                  Total Resumes
                </p>
                <h3 className="text-[#dae2fd] text-4xl font-bold leading-tight tracking-tight">
                  24,592
                </h3>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-[#171f33] border border-[#424754] p-4 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <span className="material-symbols-outlined text-green-400 bg-green-400/10 p-1 rounded-lg">
                    check_circle
                  </span>
                  <span className="text-[10px] text-green-400 font-medium">
                    98.2% Rate
                  </span>
                </div>
                <p className="text-[#c2c6d6] text-xs font-medium tracking-wide">
                  Parsed Successfully
                </p>
                <h3 className="text-[#dae2fd] text-4xl font-bold leading-tight tracking-tight">
                  24,148
                </h3>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-[#171f33] border border-[#424754] p-4 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <span className="material-symbols-outlined text-[#ffb786] bg-[#ffb786]/10 p-1 rounded-lg">
                    sync
                  </span>
                  <span className="text-[10px] text-[#c2c6d6] font-medium">
                    Live Engine
                  </span>
                </div>
                <p className="text-[#c2c6d6] text-xs font-medium tracking-wide">
                  Currently Processing
                </p>
                <h3 className="text-[#dae2fd] text-4xl font-bold leading-tight tracking-tight">
                  128
                </h3>
              </div>

              {/* Stat Card 4 */}
              <div className="bg-[#171f33] border border-[#424754] p-4 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <span className="material-symbols-outlined text-[#ffb4ab] bg-[#ffb4ab]/10 p-1 rounded-lg">
                    error_outline
                  </span>
                  <span className="text-[10px] text-[#ffb4ab] font-medium">
                    -4% Decr.
                  </span>
                </div>
                <p className="text-[#c2c6d6] text-xs font-medium tracking-wide">
                  Failed to Parse
                </p>
                <h3 className="text-[#dae2fd] text-4xl font-bold leading-tight tracking-tight">
                  316
                </h3>
              </div>
            </div>

            {/* Secondary Row: Analytics & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Analytics Chart Placeholder */}
              <div className="lg:col-span-2 bg-[#171f33] border border-[#424754] p-6 rounded-xl flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="text-lg font-semibold text-[#dae2fd]">
                    Parsing Analytics
                  </h4>
                  <select className="bg-[#131b2e] border border-[#424754] text-[10px] font-medium rounded px-2 py-1 outline-none text-white">
                    <option>Last 7 Days</option>
                    <option>Last 30 Days</option>
                  </select>
                </div>

                {/* Chart Visualization */}
                <div className="flex-1 w-full bg-[#131b2e] rounded-lg relative overflow-hidden group min-h-[300px]">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#4d8eff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#adc6ff]/10 to-transparent"></div>

                  <svg
                    className="absolute inset-0 w-full h-full"
                    preserveAspectRatio="none"
                    viewBox="0 0 1000 300"
                  >
                    <path
                      d="M0,250 Q150,200 300,220 T600,100 T1000,150"
                      fill="none"
                      stroke="#adc6ff"
                      strokeLinecap="round"
                      strokeWidth="3"
                    />
                    <path
                      d="M0,250 Q150,200 300,220 T600,100 T1000,150 L1000,300 L0,300 Z"
                      fill="url(#grad1)"
                      opacity="0.1"
                    />
                    <defs>
                      <linearGradient
                        id="grad1"
                        x1="0%"
                        x2="0%"
                        y1="0%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          style={{ stopColor: '#adc6ff', stopOpacity: 1 }}
                        />
                        <stop
                          offset="100%"
                          style={{ stopColor: '#adc6ff', stopOpacity: 0 }}
                        />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                    <p className="text-xs font-medium text-[#c2c6d6] tracking-wide">
                      Live Volume: 1.4k/hr
                    </p>
                  </div>
                </div>
              </div>

              {/* Side Feed: AI Insights */}
              <div className="bg-[#171f33] border border-[#424754] p-6 rounded-xl">
                <h4 className="text-lg font-semibold text-[#dae2fd] mb-6">
                  AI Talent Insights
                </h4>

                <div className="space-y-4">
                  <div className="flex gap-2 p-2 rounded-lg bg-[#131b2e] border border-[#424754]">
                    <span className="material-symbols-outlined text-[#df7412]">
                      psychology
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#dae2fd] tracking-wide">
                        Skills Gap Identified
                      </p>
                      <p className="text-[13px] text-[#c2c6d6] leading-relaxed">
                        Java/Kotlin candidates are 40% below target volume for
                        Q3.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 p-2 rounded-lg bg-[#131b2e] border border-[#424754]">
                    <span className="material-symbols-outlined text-[#adc6ff]">
                      trending_up
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#dae2fd] tracking-wide">
                        Volume Spike
                      </p>
                      <p className="text-[13px] text-[#c2c6d6] leading-relaxed">
                        Marketing Intern roles saw +200% resume influx today.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 p-2 rounded-lg bg-[#131b2e] border border-[#424754]">
                    <span className="material-symbols-outlined text-[#ffb4ab]">
                      warning
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#dae2fd] tracking-wide">
                        Data Anomaly
                      </p>
                      <p className="text-[13px] text-[#c2c6d6] leading-relaxed">
                        Batch #4492 has a 12% higher-than-average failure rate.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Uploads Table */}
            <section className="bg-[#171f33] border border-[#424754] rounded-xl overflow-hidden">
              <div className="px-6 py-4 flex justify-between items-center border-b border-[#424754]">
                <h4 className="text-lg font-semibold text-[#dae2fd]">
                  Recent Uploads
                </h4>
                <button className="text-[#adc6ff] text-xs font-medium hover:underline tracking-wide">
                  View All Files
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#131b2e] text-[#c2c6d6] text-xs font-medium tracking-wide">
                      <th className="px-6 py-2 font-medium border-b border-[#424754]">
                        File Name
                      </th>
                      <th className="px-6 py-2 font-medium border-b border-[#424754]">
                        Candidate
                      </th>
                      <th className="px-6 py-2 font-medium border-b border-[#424754]">
                        Timestamp
                      </th>
                      <th className="px-6 py-2 font-medium border-b border-[#424754]">
                        Status
                      </th>
                      <th className="px-6 py-2 font-medium border-b border-[#424754]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-[#424754]/30">
                    <tr className="hover:bg-[#222a3d] transition-colors">
                      <td className="px-6 py-4 text-[#dae2fd] font-semibold">
                        resume_sarah_connor.pdf
                      </td>
                      <td className="px-6 py-4 text-[#c2c6d6]">
                        Sarah Connor
                      </td>
                      <td className="px-6 py-4 text-[10px] font-medium opacity-60">
                        Today, 10:45 AM
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-1 rounded bg-green-900/30 text-green-400 text-[10px] font-medium ring-1 ring-green-400/30">
                          Parsed
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="material-symbols-outlined text-[#c2c6d6] cursor-pointer hover:text-[#adc6ff]">
                          more_horiz
                        </span>
                      </td>
                    </tr>

                    <tr className="hover:bg-[#222a3d] transition-colors">
                      <td className="px-6 py-4 text-[#dae2fd] font-semibold">
                        john_wick_cv_2023.docx
                      </td>
                      <td className="px-6 py-4 text-[#c2c6d6]">John Wick</td>
                      <td className="px-6 py-4 text-[10px] font-medium opacity-60">
                        Today, 09:22 AM
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-1 rounded bg-[#4d8eff]/20 text-[#adc6ff] text-[10px] font-medium ring-1 ring-[#adc6ff]/30">
                          Processing
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="material-symbols-outlined text-[#c2c6d6] cursor-pointer hover:text-[#adc6ff]">
                          more_horiz
                        </span>
                      </td>
                    </tr>

                    <tr className="hover:bg-[#222a3d] transition-colors">
                      <td className="px-6 py-4 text-[#dae2fd] font-semibold">
                        scan_copy_001.pdf
                      </td>
                      <td className="px-6 py-4 text-[#c2c6d6]">Unknown</td>
                      <td className="px-6 py-4 text-[10px] font-medium opacity-60">
                        Yesterday, 11:59 PM
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-1 rounded bg-[#93000a]/20 text-[#ffb4ab] text-[10px] font-medium ring-1 ring-[#ffb4ab]/30">
                          Failed
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="material-symbols-outlined text-[#c2c6d6] cursor-pointer hover:text-[#adc6ff]">
                          more_horiz
                        </span>
                      </td>
                    </tr>

                    <tr className="hover:bg-[#222a3d] transition-colors">
                      <td className="px-6 py-4 text-[#dae2fd] font-semibold">
                        engineer_senior_level.pdf
                      </td>
                      <td className="px-6 py-4 text-[#c2c6d6]">
                        Marcus Wright
                      </td>
                      <td className="px-6 py-4 text-[10px] font-medium opacity-60">
                        Yesterday, 04:15 PM
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-1 rounded bg-green-900/30 text-green-400 text-[10px] font-medium ring-1 ring-green-400/30">
                          Parsed
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="material-symbols-outlined text-[#c2c6d6] cursor-pointer hover:text-[#adc6ff]">
                          more_horiz
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;