// import { useState } from 'react'
// import './App.css'

// function App() {
//   return (
//     <div className="min-h-screen bg-slate-950 flex items-center justify-center">
//       <div className="bg-white rounded-2xl p-10 shadow-2xl text-center">
//         <h1 className="text-4xl font-bold text-blue-600">
//           AI Resume Analyzer
//         </h1>

//         <p className="mt-4 text-gray-600">
//           Tailwind CSS successfully installed!
//         </p>

//         <button className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700 transition">
//           Get Started
//         </button>
//       </div>
//     </div>
//   )
// }

// export default App


import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function handleNavigation(page) {
    setActivePage(page);
    setSidebarOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#080d18] text-white">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activePage={activePage}
          onNavigate={handleNavigation}
        />

        {/* Main content */}
        <main className="min-w-0 flex-1">
          <Topbar
            activePage={activePage}
            onMenuClick={() => setSidebarOpen(true)}
          />

          <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
            {activePage === "Dashboard" ? (
              <Dashboard />
            ) : (
              <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
                <h1 className="text-2xl font-bold text-white">
                  {activePage}
                </h1>

                <p className="mt-3 max-w-md text-sm text-slate-400">
                  This section is coming soon. We will build this
                  feature in the next development phases.
                </p>

                <button
                  onClick={() => setActivePage("Dashboard")}
                  className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500"
                >
                  Back to Dashboard
                </button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;