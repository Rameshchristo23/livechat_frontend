"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../../services/authService";
import { useAuthStore } from "../../context/authStore";

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [form, setForm] = useState({ name: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.password) {
      setError("Name and password are required");
      return;
    }

    setLoading(true);
    try {
      const data = await loginUser(form);
      setAuth(data);
      router.push("/chat");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#160535] p-4 md:p-8">
      <section className="w-full max-w-5xl overflow-hidden rounded-2xl bg-[#efefef] shadow-[0_20px_60px_rgba(255,255,255,0.35)]">
        <div className="grid min-h-[560px] grid-cols-1 md:grid-cols-[40%_60%]">
          <aside className="relative hidden overflow-hidden bg-gradient-to-b from-[#160535] to-[#2b2761] md:block">
            <div className="absolute -left-24 top-16 h-80 w-80 rotate-45 bg-[#856feb]/40" />
            <div className="absolute left-20 top-0 h-60 w-60 rotate-45 bg-[#856feb]/70" />
            <div className="absolute -left-20 bottom-8 h-72 w-72 rotate-45 bg-[#856feb]/20" />
            <div className="relative z-10 py-14 text-white">
              <div className="mb-6 inline-block rounded-r-full bg-white px-8 py-3 text-sm font-bold text-[#1f1f1f]">LOGIN</div>
              <p className="text-2xl font-extrabold px-8 tracking-wide text-white/85">SIGN IN</p>
            </div>
          </aside>

          <form onSubmit={onSubmit} className="flex flex-col bg-[#efefef] px-8 py-12 md:px-14">
            <div className="mb-10 flex flex-col items-center">
              <div className="mb-4 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-b from-[#856feb] to-[#160535] text-4xl text-white shadow-lg">
                <span>◉</span>
              </div>
              <h1 className="text-4xl font-black tracking-wide text-[#160535]">LOGIN</h1>
            </div>

            <label className="mb-6 block">
              <span className="mb-2 block text-sm text-[#7c7c7c]">Name</span>
              <input
                name="name"
                placeholder="Enter your name"
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full border-0 border-b border-[#bababa] bg-transparent px-3 py-2 text-[#3b3b3b] outline-none placeholder:text-[#b5b5b5] focus:border-[#856feb]"
              />
            </label>

            <label className="mb-2 block">
              <span className="mb-2 block text-sm text-[#7c7c7c]">Password</span>
              <input
                name="password"
                type="password"
                placeholder="Enter password"
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                className="w-full border-0 border-b border-[#bababa] bg-transparent px-3 py-2 text-[#3b3b3b] outline-none placeholder:text-[#b5b5b5] focus:border-[#856feb]"
              />
            </label>

            {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

            <div className="mt-8 flex items-center justify-between gap-4">
              <a href="/register" className="text-xs font-semibold text-[#2b2761] hover:underline">
                Need account?
              </a>
              <button
                disabled={loading}
                className="rounded-full bg-gradient-to-r from-[#856feb] to-[#160535] px-8 py-2 text-sm font-bold text-white shadow disabled:opacity-70"
              >
                {loading ? "LOGGING IN..." : "LOGIN"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
