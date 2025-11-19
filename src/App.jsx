import React, { useState } from "react";
import Dashboard from "./components/Dashboard.jsx";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function calculateAge(dobString) {
  if (!dobString) return null;
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}

const interestOptions = [
  "Cooking","Hiking","Art","Travel","Music","Books","Yoga","Tech","Movies","Gym",
  "Photography","Gaming","Dancing","Foodie","Pets"
];

const dealbreakerOptions = [
  "Smoking",
  "Heavy drinking",
  "Doesn't want kids",
  "Wants kids",
  "Not open to long-distance",
  "Dishonesty",
  "Poor communication",
];

export default function App() {
  // stages: register -> verify -> login -> setup -> app
  const [stage, setStage] = useState("register");
  const [auth, setAuth] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ email: "", password: "", confirm: "" });
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [verifyCodeInput, setVerifyCodeInput] = useState("");
  const [sentCode] = useState("123456"); // fake code for prototype
  const [error, setError] = useState("");

  const [profileDraft, setProfileDraft] = useState({
    firstName: "",
    dob: "",
    age: null,
    gender: "",
    seeking: "",
    interests: [],
    goals: "Long-term",
    lifestyle: { smoke: false, drink: "social" },
    location: "",
    about: "",
    coupleMode: false,
    // NEW fields
    dealbreakers: [],
    distancePreference: "",
    preferMinAge: 22,
    preferMaxAge: 40,
  });
  const [profileStep, setProfileStep] = useState(1); // 1..3
  const [profile, setProfile] = useState(null);

  const toggleInterest = (value) => {
    setProfileDraft((prev) => {
      const exists = prev.interests.includes(value);
      return {
        ...prev,
        interests: exists ? prev.interests.filter((i) => i !== value) : [...prev.interests, value],
      };
    });
  };

  const toggleDealbreaker = (value) => {
    setProfileDraft((prev) => {
      const exists = prev.dealbreakers.includes(value);
      return {
        ...prev,
        dealbreakers: exists ? prev.dealbreakers.filter((i) => i !== value) : [...prev.dealbreakers, value],
      };
    });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!emailRegex.test(registerForm.email)) {
      setError("Please enter a valid email.");
      return;
    }
    if (!registerForm.password || registerForm.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (registerForm.password !== registerForm.confirm) {
      setError("Passwords do not match.");
      return;
    }
    // Save auth, then go to fake email verification
    setAuth({ email: registerForm.email, password: registerForm.password });
    setVerifyCodeInput("");
    setStage("verify");
  };

  const handleVerifySubmit = (e) => {
    e.preventDefault();
    setError("");
    if (verifyCodeInput !== sentCode) {
      setError("Incorrect code. For this prototype, use 123456.");
      return;
    }
    // Email "verified", move to login
    setStage("login");
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (loginForm.email !== auth.email || loginForm.password !== auth.password) {
      setError("Incorrect email or password. Use the account you just created.");
      return;
    }
    setStage("setup");
  };

  const handleProfileNext = () => {
    setError("");
    if (profileStep === 1) {
      if (!profileDraft.firstName.trim()) {
        setError("Please enter your first name.");
        return;
      }
      if (!profileDraft.dob) {
        setError("Please choose your date of birth.");
        return;
      }
      const age = calculateAge(profileDraft.dob);
      if (!age || age < 20) {
        setError("You must be at least 20 years old to use Ideal Dating.");
        return;
      }
      if (!profileDraft.gender) {
        setError("Please select your gender.");
        return;
      }
      if (!profileDraft.seeking) {
        setError("Please select who you are seeking.");
        return;
      }
      setProfileDraft((prev) => ({ ...prev, age }));
      setProfileStep(2);
      return;
    }

    if (profileStep === 2) {
      if (profileDraft.interests.length === 0) {
        setError("Please choose at least one interest.");
        return;
      }
      if (!profileDraft.goals) {
        setError("Please select your relationship goal.");
        return;
      }
      if (!profileDraft.distancePreference) {
        setError("Please choose your distance preference.");
        return;
      }
      if (
        !profileDraft.preferMinAge ||
        !profileDraft.preferMaxAge ||
        profileDraft.preferMinAge < 20 ||
        profileDraft.preferMinAge >= profileDraft.preferMaxAge
      ) {
        setError("Please set a valid preferred age range (min at least 20 and less than max).");
        return;
      }
      setProfileStep(3);
      return;
    }

    if (profileStep === 3) {
      const age = profileDraft.age ?? calculateAge(profileDraft.dob);
      const finalProfile = { ...profileDraft, age };
      setProfile(finalProfile);
      setStage("app");
    }
  };

  const handleProfileBack = () => {
    setError("");
    if (profileStep > 1) setProfileStep((s) => s - 1);
  };

  if (stage === "app" && profile) {
    const combinedUser = {
      name: profile.firstName || "You",
      email: auth.email,
      age: profile.age,
      gender: profile.gender,
      seeking: profile.seeking,
      interests: profile.interests,
      lifestyle: profile.lifestyle,
      goals: profile.goals,
      location: profile.location,
      about: profile.about,
      coupleMode: profile.coupleMode || false,
      // pass through new preference fields
      dealbreakers: profile.dealbreakers,
      distancePreference: profile.distancePreference,
      preferMinAge: profile.preferMinAge,
      preferMaxAge: profile.preferMaxAge,
    };

    return (
      <Dashboard
        user={combinedUser}
        onUserUpdate={(updated) => {
          setProfile((prev) => ({ ...(prev || {}), ...(updated || {}) }));
        }}
      />
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-rose-50 via-rose-50/40 to-indigo-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl bg-white/90 shadow-2xl border border-white/60 p-5">
        <h1 className="text-xl font-semibold text-slate-900 mb-1 flex items-center gap-2">
          <span>Ideal Dating</span>
          <span className="text-pink-500" aria-hidden>💞</span>
        </h1>
        {stage === "register" && (
          <p className="text-sm text-slate-500 mb-4">
            Create your account to begin your Ideal Dating journey.
          </p>
        )}
        {stage === "verify" && (
          <p className="text-sm text-slate-500 mb-4">
            We sent a 6-digit code to <b>{auth.email}</b>. For this prototype, use <b>123456</b> to continue.
          </p>
        )}
        {stage === "login" && (
          <p className="text-sm text-slate-500 mb-4">
            Sign in with the account you just created.
          </p>
        )}
        {stage === "setup" && (
          <p className="text-sm text-slate-500 mb-4">
            Tell us about you so we can find your best matches.
          </p>
        )}

        {error && (
          <div className="mb-3 text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
            {error}
          </div>
        )}

        {stage === "register" && (
          <form onSubmit={handleRegisterSubmit} className="grid gap-3">
            <label className="grid gap-1 text-sm">
              Email address
              <input
                type="email"
                className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                placeholder="you@example.com"
                value={registerForm.email}
                onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Create password
              <input
                type="password"
                className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                placeholder="At least 8 characters"
                value={registerForm.password}
                onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Confirm password
              <input
                type="password"
                className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                placeholder="Re-enter password"
                value={registerForm.confirm}
                onChange={(e) => setRegisterForm({ ...registerForm, confirm: e.target.value })}
              />
            </label>
            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-pink-500 text-white text-sm font-medium py-2.5 shadow-lg shadow-pink-500/30"
            >
              Create account
            </button>
            <button
              type="button"
              className="text-xs text-slate-500 mt-1 underline"
              onClick={() => setStage("login")}
            >
              Already have an account? Sign in
            </button>
          </form>
        )}

        {stage === "verify" && (
          <form onSubmit={handleVerifySubmit} className="grid gap-3">
            <label className="grid gap-1 text-sm">
              6-digit code
              <input
                type="text"
                maxLength={6}
                className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm tracking-[0.3em] text-center"
                placeholder="123456"
                value={verifyCodeInput}
                onChange={(e) => setVerifyCodeInput(e.target.value)}
              />
            </label>
            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-pink-500 text-white text-sm font-medium py-2.5 shadow-lg shadow-pink-500/30"
            >
              Verify email
            </button>
            <button
              type="button"
              className="text-xs text-slate-500 mt-1 underline"
              onClick={() => setStage("register")}
            >
              Back to registration
            </button>
          </form>
        )}

        {stage === "login" && (
          <form onSubmit={handleLoginSubmit} className="grid gap-3">
            <label className="grid gap-1 text-sm">
              Email address
              <input
                type="email"
                className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                placeholder="you@example.com"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Password
              <input
                type="password"
                className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                placeholder="Your password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
            </label>
            <button
              type="submit"
              className="mt-2 w-full rounded-xl bg-pink-500 text-white text-sm font-medium py-2.5 shadow-lg shadow-pink-500/30"
            >
              Sign in
            </button>
            <button
              type="button"
              className="text-xs text-slate-500 mt-1 underline"
              onClick={() => setStage("register")}
            >
              Need to create an account? Register
            </button>
          </form>
        )}

        {stage === "setup" && (
          <div className="grid gap-3">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
              <span>Profile setup</span>
              <span>Step {profileStep} of 3</span>
            </div>

            {profileStep === 1 && (
              <div className="grid gap-3">
                <label className="grid gap-1 text-sm">
                  First name
                  <input
                    className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                    placeholder="Jamal"
                    value={profileDraft.firstName}
                    onChange={(e) => setProfileDraft({ ...profileDraft, firstName: e.target.value })}
                  />
                </label>
                <label className="grid gap-1 text-sm">
                  Date of birth
                  <input
                    type="date"
                    className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                    value={profileDraft.dob}
                    onChange={(e) => setProfileDraft({ ...profileDraft, dob: e.target.value })}
                  />
                  {profileDraft.dob && (
                    <span className="text-[11px] text-slate-500">
                      Age (automatically calculated): {calculateAge(profileDraft.dob) ?? "—"}
                    </span>
                  )}
                </label>
                <label className="grid gap-1 text-sm">
                  Gender
                  <select
                    className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                    value={profileDraft.gender}
                    onChange={(e) => setProfileDraft({ ...profileDraft, gender: e.target.value })}
                  >
                    <option value="">Select</option>
                    <option>Woman</option>
                    <option>Man</option>
                    <option>Non-binary</option>
                    <option>Prefer not to say</option>
                  </select>
                </label>
                <label className="grid gap-1 text-sm">
                  Seeking
                  <select
                    className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                    value={profileDraft.seeking}
                    onChange={(e) => setProfileDraft({ ...profileDraft, seeking: e.target.value })}
                  >
                    <option value="">Select</option>
                    <option>Women</option>
                    <option>Men</option>
                    <option>Everyone</option>
                  </select>
                </label>
              </div>
            )}

            {profileStep === 2 && (
              <div className="grid gap-3">
                <div className="grid gap-1 text-sm">
                  <span>Interests & hobbies</span>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((i) => {
                      const active = profileDraft.interests.includes(i);
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => toggleInterest(i)}
                          className={
                            "px-3 py-1 rounded-full border text-xs " +
                            (active
                              ? "bg-pink-500 text-white border-pink-500"
                              : "bg-white/70 border-slate-200")
                          }
                        >
                          {i}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-1 text-sm">
                  <span>Relationship goal</span>
                  <select
                    className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                    value={profileDraft.goals}
                    onChange={(e) => setProfileDraft({ ...profileDraft, goals: e.target.value })}
                  >
                    <option>Long-term</option>
                    <option>Long-distance</option>
                    <option>Casual → Long-term</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={profileDraft.lifestyle.smoke}
                      onChange={(e) =>
                        setProfileDraft({
                          ...profileDraft,
                          lifestyle: { ...profileDraft.lifestyle, smoke: e.target.checked },
                        })
                      }
                    />
                    Smokes
                  </label>
                  <label className="grid gap-1">
                    Drinks
                    <select
                      className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                      value={profileDraft.lifestyle.drink}
                      onChange={(e) =>
                        setProfileDraft({
                          ...profileDraft,
                          lifestyle: { ...profileDraft.lifestyle, drink: e.target.value },
                        })
                      }
                    >
                      <option value="never">never</option>
                      <option value="rarely">rarely</option>
                      <option value="social">social</option>
                    </select>
                  </label>
                </div>

                <div className="grid gap-1 text-sm">
                  <span>Dealbreakers (select any)</span>
                  <div className="flex flex-wrap gap-2">
                    {dealbreakerOptions.map((d) => {
                      const active = profileDraft.dealbreakers.includes(d);
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => toggleDealbreaker(d)}
                          className={
                            "px-3 py-1 rounded-full border text-xs " +
                            (active
                              ? "bg-red-500 text-white border-red-500"
                              : "bg-white/70 border-slate-200")
                          }
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-1 text-sm">
                  <span>Distance preference</span>
                  <select
                    className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                    value={profileDraft.distancePreference}
                    onChange={(e) =>
                      setProfileDraft({ ...profileDraft, distancePreference: e.target.value })
                    }
                  >
                    <option value="">Select</option>
                    <option>Same city only</option>
                    <option>Within 50 km</option>
                    <option>Within 200 km</option>
                    <option>Anywhere / long-distance</option>
                  </select>
                </div>

                <div className="grid gap-1 text-sm">
                  <span>Preferred age range</span>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={20}
                      className="w-20 rounded-xl border border-slate-200 bg-white/80 px-2 py-1 text-xs"
                      value={profileDraft.preferMinAge}
                      onChange={(e) =>
                        setProfileDraft({ ...profileDraft, preferMinAge: Number(e.target.value) })
                      }
                    />
                    <span className="text-xs">to</span>
                    <input
                      type="number"
                      min={20}
                      className="w-20 rounded-xl border border-slate-200 bg-white/80 px-2 py-1 text-xs"
                      value={profileDraft.preferMaxAge}
                      onChange={(e) =>
                        setProfileDraft({ ...profileDraft, preferMaxAge: Number(e.target.value) })
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {profileStep === 3 && (
              <div className="grid gap-3">
                <label className="grid gap-1 text-sm">
                  City / Location (optional)
                  <input
                    className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm"
                    placeholder="City"
                    value={profileDraft.location}
                    onChange={(e) => setProfileDraft({ ...profileDraft, location: e.target.value })}
                  />
                </label>
                <label className="grid gap-1 text-sm">
                  About you (optional)
                  <textarea
                    rows={3}
                    className="rounded-xl border border-slate-200 bg-white/80 px-3 py-2 text-sm resize-none"
                    placeholder="Share a short intro you’d like your future match to see…"
                    value={profileDraft.about}
                    onChange={(e) => setProfileDraft({ ...profileDraft, about: e.target.value })}
                  />
                </label>
                <div className="grid gap-1 text-xs text-slate-500">
                  <span>
                    Optional: upload a short intro video or photo later inside your profile. This prototype doesn’t store
                    real files yet, but the flow reserves space for it.
                  </span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between mt-2 gap-2">
              <button
                type="button"
                disabled={profileStep === 1}
                onClick={handleProfileBack}
                className={
                  "px-3 py-2 rounded-xl border text-xs " +
                  (profileStep === 1
                    ? "opacity-40 cursor-not-allowed"
                    : "border-slate-200 bg-white/70")
                }
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleProfileNext}
                className="flex-1 px-3 py-2 rounded-xl bg-pink-500 text-white text-sm font-medium shadow-lg shadow-pink-500/30"
              >
                {profileStep === 3 ? "Finish profile" : "Continue"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
