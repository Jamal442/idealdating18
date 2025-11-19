import React, { useState, useEffect } from "react";

const TABS = ["home", "discover", "messages", "couple", "profile", "settings"];

const MATCHES = [
  { id: 1, name: "Ari", age: 24, interests: ["Cooking", "Hiking"] },
  { id: 2, name: "Noah", age: 27, interests: ["Travel", "Music"] },
  { id: 3, name: "Maya", age: 26, interests: ["Books", "Yoga"] },
];

function Dashboard({ user: incomingUser, onUserUpdate }) {
  const defaultUser = {
    name: "You",
    email: "",
    age: null,
    gender: "",
    seeking: "",
    interests: [],
    lifestyle: { smoke: false, drink: "social" },
    goals: "Long-term",
    location: "",
    about: "",
    coupleMode: false,
  };

  const [user, setUser] = useState({ ...defaultUser, ...(incomingUser || {}) });
  const [tab, setTab] = useState("home");
  const [partnerName, setPartnerName] = useState("");
  const [themeMode, setThemeMode] = useState("light");
  const [accent, setAccent] = useState("#ec4899");

  useEffect(() => {
    onUserUpdate && onUserUpdate(user);
  }, [user, onUserUpdate]);

  const handleConnect = (match) => {
    setUser((prev) => ({ ...prev, coupleMode: true }));
    setPartnerName(match.name);
    setTab("home");
  };

  const greeting = () => {
    const hour = new Date().getHours();
    const salutation = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    if (user.coupleMode && partnerName) {
      return `${salutation}, ${user.name} & ${partnerName}`;
    }
    return `${salutation}, ${user.name}`;
  };

  return (
    <div
      className={themeMode === "dark" ? "dark" : ""}
      style={{ "--accent": accent }}
    >
      <div className="min-h-screen w-full bg-gradient-to-b from-rose-50 via-rose-50/40 to-indigo-50 dark:from-slate-900 dark:to-slate-900 text-slate-900 dark:text-slate-100">
        <div className="mx-auto max-w-md px-4 pb-24 pt-6">
          <header className="mb-4">
            <h1 className="text-xl font-semibold flex items-center gap-2">
              <span>{greeting()}</span>
              <span aria-hidden>💫</span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {user.coupleMode ? "Couple Mode unlocked — games and shared tools are now available." : "Single Mode — once you match with someone, Couple Mode will unlock."}
            </p>
          </header>

          {tab === "home" && (
            <div className="grid gap-3 mt-3">
              <div className="rounded-2xl bg-white/90 dark:bg-slate-800 p-4 border border-white/60 dark:border-slate-700">
                <h2 className="text-sm font-semibold mb-1">Connection Hub 💌</h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 mb-2">
                  This is your main space. When you unlock Couple Mode, you’ll see shared games, a vault, and your bucket list here.
                </p>
                {!user.coupleMode && (
                  <button
                    onClick={() => setTab("discover")}
                    className="mt-1 inline-flex items-center justify-center rounded-xl px-3 py-1.5 text-xs font-medium text-white"
                    style={{ backgroundColor: accent }}
                  >
                    Go to Discover
                  </button>
                )}
              </div>

              <div className="rounded-2xl bg-white/90 dark:bg-slate-800 p-4 border border-white/60 dark:border-slate-700">
                <h2 className="text-sm font-semibold mb-1">Today’s Love Challenge 🌅</h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Send a kind message or compliment to someone important today.
                </p>
              </div>
            </div>
          )}

          {tab === "discover" && (
            <div className="mt-3 rounded-2xl bg-white/90 dark:bg-slate-800 p-4 border border-white/60 dark:border-slate-700">
              <h2 className="text-sm font-semibold mb-2">Discover 🔥</h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mb-2">
                Here are a few example matches based on age and shared interests.
              </p>
              <div className="grid gap-2">
                {MATCHES.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold text-sm">{m.name}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Age {m.age} • {m.interests.join(", ")}
                      </div>
                    </div>
                    {!user.coupleMode && (
                      <button
                        onClick={() => handleConnect(m)}
                        className="rounded-lg px-2 py-1 text-[11px] text-white"
                        style={{ backgroundColor: accent }}
                      >
                        Connect
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "messages" && (
            <div className="mt-3 rounded-2xl bg-white/90 dark:bg-slate-800 p-4 border border-white/60 dark:border-slate-700">
              <h2 className="text-sm font-semibold mb-2">Messages 💬</h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                This prototype shows how your inbox could look. Real-time chat will be added when you build the full app.
              </p>
            </div>
          )}

          {tab === "couple" && user.coupleMode && (
            <div className="mt-3 grid gap-3">
              <div className="rounded-2xl bg-white/90 dark:bg-slate-800 p-4 border border-white/60 dark:border-slate-700">
                <h2 className="text-sm font-semibold mb-1">Couple Space 💑</h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Shared games, vault, gallery, and a bucket list will live here for you and your partner.
                </p>
              </div>
              <div className="rounded-2xl bg-white/90 dark:bg-slate-800 p-4 border border-white/60 dark:border-slate-700">
                <h2 className="text-sm font-semibold mb-1">Example tools</h2>
                <ul className="text-xs list-disc ml-4 text-slate-600 dark:text-slate-300">
                  <li>Vault 🔐 for private memories</li>
                  <li>Shared Gallery 🖼️ for photos</li>
                  <li>Bucket List 📝 you complete together</li>
                  <li>Conflict Softener 🕊️ and Apology Builder 💌</li>
                </ul>
              </div>
            </div>
          )}

          {tab === "profile" && (
            <div className="mt-3 rounded-2xl bg-white/90 dark:bg-slate-800 p-4 border border-white/60 dark:border-slate-700 grid gap-2 text-sm">
              <h2 className="text-sm font-semibold mb-1">Profile 👤</h2>
              <label className="grid gap-1 text-xs">
                Name
                <input
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900 px-3 py-2 text-xs"
                  value={user.name}
                  onChange={(e) => setUser((prev) => ({ ...prev, name: e.target.value }))}
                />
              </label>
              <label className="grid gap-1 text-xs">
                Email
                <input
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900 px-3 py-2 text-xs"
                  value={user.email}
                  onChange={(e) => setUser((prev) => ({ ...prev, email: e.target.value }))}
                />
              </label>
              <label className="grid gap-1 text-xs">
                Age
                <input
                  type="number"
                  min={20}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900 px-3 py-2 text-xs"
                  value={user.age || ""}
                  onChange={(e) => setUser((prev) => ({ ...prev, age: Number(e.target.value) }))}
                />
              </label>
              <label className="grid gap-1 text-xs">
                About
                <textarea
                  rows={3}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900 px-3 py-2 text-xs resize-none"
                  value={user.about || ""}
                  onChange={(e) => setUser((prev) => ({ ...prev, about: e.target.value }))}
                />
              </label>
            </div>
          )}

          {tab === "settings" && (
            <div className="mt-3 rounded-2xl bg-white/90 dark:bg-slate-800 p-4 border border-white/60 dark:border-slate-700 grid gap-3 text-sm">
              <h2 className="text-sm font-semibold mb-1">Settings ⚙️</h2>
              <div className="grid gap-1 text-xs">
                <span>Theme</span>
                <div className="flex gap-2">
                  <button
                    className={`px-3 py-1 rounded-xl border text-xs ${themeMode === "light" ? "border-pink-500" : "border-slate-300"}`}
                    onClick={() => setThemeMode("light")}
                  >
                    Light
                  </button>
                  <button
                    className={`px-3 py-1 rounded-xl border text-xs ${themeMode === "dark" ? "border-pink-500" : "border-slate-300"}`}
                    onClick={() => setThemeMode("dark")}
                  >
                    Dark
                  </button>
                </div>
              </div>
              <div className="grid gap-1 text-xs">
                <span>Accent colour</span>
                <div className="flex gap-2">
                  {["#ec4899", "#0ea5e9", "#22c55e", "#f97316"].map((c) => (
                    <button
                      key={c}
                      onClick={() => setAccent(c)}
                      className={`w-7 h-7 rounded-full border ${accent === c ? "border-slate-900" : "border-slate-300"}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-md rounded-2xl bg-white/90 dark:bg-slate-800 backdrop-blur shadow-lg border border-white/60 dark:border-slate-700">
          <div className="flex">
            {TABS.map((t) => {
              if (t === "couple" && !user.coupleMode) return null;
              const label = t[0].toUpperCase() + t.slice(1);
              const icon =
                t === "home" ? "❤️" :
                t === "discover" ? "🔥" :
                t === "messages" ? "💬" :
                t === "couple" ? "💑" :
                t === "profile" ? "👤" :
                "⚙️";
              return (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`flex-1 flex flex-col items-center justify-center py-2 text-xs ${tab === t ? "text-pink-600" : "text-slate-400"}`}
                >
                  <span className="text-lg" aria-hidden>{icon}</span>
                  <span className="text-[10px]">{label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Dashboard;
