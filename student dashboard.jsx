import React, { useState } from "react";

// Single-file React component for a responsive student dashboard
// - Uses Tailwind CSS utility classes for styling
// - Sidebar (collapsible on small screens), Topbar, and Main content area
// - Cards for quick stats, notifications, courses, and recent activities
// - Default export is the Dashboard component

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Sample data (replace with real API data in a real app)
  const stats = [
    { id: 1, title: "Current GPA", value: "8.6/10" },
    { id: 2, title: "Credits Earned", value: "62" },
    { id: 3, title: "Courses This Sem.", value: "6" },
    { id: 4, title: "Pending Assignments", value: "3" },
  ];

  const courses = [
    { id: 1, code: "CSE201", name: "Data Structures", marks: "82" },
    { id: 2, code: "CSE202", name: "DBMS", marks: "78" },
    { id: 3, code: "CSE203", name: "Operating Systems", marks: "85" },
  ];

  const notifications = [
    { id: 1, text: "Assignment 3 due tomorrow", time: "2h ago" },
    { id: 2, text: "New grades posted for DBMS", time: "1d ago" },
  ];

  const activities = [
    { id: 1, text: "Submitted assignment: DS - Hashing", time: "3h ago" },
    { id: 2, text: "Joined study group: Algorithms", time: "1d ago" },
    { id: 3, text: "Attendance marked: 2025-11-26", time: "2d ago" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Top bar */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-3">
              <button
                className="p-2 rounded-md md:hidden hover:bg-gray-100"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle sidebar"
              >
                {/* Hamburger */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <h1 className="text-lg font-semibold">Student Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-3">
                <div className="text-sm text-gray-600">Jagadeesh</div>
                <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white">J</div>
              </div>
              <button className="p-2 rounded-md hover:bg-gray-100" aria-label="Notifications">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar - hidden on small screens unless toggled */}
          <aside
            className={`transform md:translate-x-0 transition-transform duration-200 ease-in-out md:static md:block bg-white md:bg-transparent rounded-lg md:rounded-none shadow md:shadow-none z-40 md:z-auto w-64 p-4 md:p-0 ${
              sidebarOpen ? "block absolute left-4 top-20" : "hidden"
            }`}
            aria-label="Sidebar"
          >
            <nav className="space-y-2">
              <a className="flex items-center gap-3 p-3 rounded-md hover:bg-gray-100" href="#">
                <span className="w-8 h-8 rounded-md bg-indigo-100 flex items-center justify-center">🏠</span>
                <span className="font-medium">Overview</span>
              </a>
              <a className="flex items-center gap-3 p-3 rounded-md hover:bg-gray-100" href="#">
                <span className="w-8 h-8 rounded-md bg-indigo-100 flex items-center justify-center">📚</span>
                <span className="font-medium">Courses</span>
              </a>
              <a className="flex items-center gap-3 p-3 rounded-md hover:bg-gray-100" href="#">
                <span className="w-8 h-8 rounded-md bg-indigo-100 flex items-center justify-center">📝</span>
                <span className="font-medium">Assignments</span>
              </a>
              <a className="flex items-center gap-3 p-3 rounded-md hover:bg-gray-100" href="#">
                <span className="w-8 h-8 rounded-md bg-indigo-100 flex items-center justify-center">📊</span>
                <span className="font-medium">Grades</span>
              </a>
              <a className="flex items-center gap-3 p-3 rounded-md hover:bg-gray-100" href="#">
                <span className="w-8 h-8 rounded-md bg-indigo-100 flex items-center justify-center">⚙️</span>
                <span className="font-medium">Settings</span>
              </a>
            </nav>
          </aside>

          {/* Main content - takes remaining space */}
          <main className="flex-1">
            {/* Quick stats */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {stats.map((s) => (
                <div key={s.id} className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="text-sm text-gray-500">{s.title}</div>
                  <div className="mt-2 text-2xl font-semibold">{s.value}</div>
                </div>
              ))}
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Courses & Marks */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium">Courses & Marks</h2>
                    <button className="text-sm p-1 rounded hover:bg-gray-100">View all</button>
                  </div>

                  <div className="mt-4 divide-y">
                    {courses.map((c) => (
                      <div key={c.id} className="py-3 flex items-center justify-between">
                        <div>
                          <div className="font-medium">{c.code} - {c.name}</div>
                          <div className="text-sm text-gray-500">Instructor: Prof. Kumar</div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold">{c.marks}</div>
                          <div className="text-sm text-gray-500">Marks</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h2 className="text-lg font-medium">Recent Activities</h2>
                  <ul className="mt-3 space-y-3">
                    {activities.map((a) => (
                      <li key={a.id} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">🔔</div>
                        <div>
                          <div className="text-sm">{a.text}</div>
                          <div className="text-xs text-gray-400">{a.time}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Notifications & Actions */}
              <aside className="space-y-6">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-medium">Notifications</h2>
                    <button className="text-sm p-1 rounded hover:bg-gray-100">Clear</button>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {notifications.map((n) => (
                      <li key={n.id} className="text-sm">
                        <div className="font-medium">{n.text}</div>
                        <div className="text-xs text-gray-400">{n.time}</div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h2 className="text-lg font-medium">Quick Actions</h2>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button className="p-2 rounded-md border text-sm hover:bg-gray-50">Submit Assignment</button>
                    <button className="p-2 rounded-md border text-sm hover:bg-gray-50">Request Transcript</button>
                    <button className="p-2 rounded-md border text-sm hover:bg-gray-50">Join Study Group</button>
                    <button className="p-2 rounded-md border text-sm hover:bg-gray-50">Contact Instructor</button>
                  </div>
                </div>

                <div className="hidden md:block bg-white rounded-lg p-4 shadow-sm">
                  <h2 className="text-lg font-medium">Profile</h2>
                  <div className="mt-3 text-sm text-gray-600">Second year, CSE - KL University</div>
                </div>
              </aside>
            </section>

            {/* Small footer note */}
            <div className="mt-6 text-xs text-gray-400">Last updated: just now</div>
          </main>
        </div>
      </div>

      {/* Overlay when sidebar is open on small screens */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}
    </div>
  );
}
