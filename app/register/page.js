"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser } from "../../services/authService";
import { useAuthStore } from "../../context/authStore";

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    profilePic: null,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [profilePreview, setProfilePreview] = useState("");

  useEffect(() => {
    return () => {
      if (profilePreview) URL.revokeObjectURL(profilePreview);
    };
  }, [profilePreview]);

  const onChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profilePic") {
      const file = files?.[0] || null;
      if (profilePreview) URL.revokeObjectURL(profilePreview);
      setProfilePreview(file ? URL.createObjectURL(file) : "");
    }
    setForm((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("Name, email, and password are required");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("password", form.password);
      if (form.profilePic) formData.append("profilePic", form.profilePic);

      const data = await registerUser(formData);
      setAuth(data);
      router.push("/chat");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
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
              <div className="mb-6 inline-block rounded-r-full bg-white px-8 py-3 text-sm font-bold text-[#1f1f1f]">REGISTER</div>
              <p className="px-8 text-2xl font-extrabold tracking-wide text-white/85">CREATE ACCOUNT</p>
            </div>
          </aside>

          <form onSubmit={onSubmit} className="flex flex-col bg-[#efefef] px-8 py-10 md:px-14">
            <div className="mb-8 flex flex-col items-center">
              <div className="mb-4 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-b from-[#856feb] to-[#160535] text-4xl text-white shadow-lg">
                <span>O</span>
              </div>
              <h1 className="text-4xl font-black tracking-wide text-[#160535]">REGISTER</h1>
            </div>

            <label className="mb-4 block">
              <span className="mb-2 block text-sm text-[#7c7c7c]">Profile Picture (optional)</span>
              <input
                name="profilePic"
                type="file"
                accept="image/*"
                onChange={onChange}
                className="w-full border-0 border-b border-[#bababa] bg-transparent px-3 py-2 text-sm text-[#3b3b3b] file:mr-3 file:rounded-full file:border-0 file:bg-gradient-to-r file:from-[#856feb] file:to-[#160535] file:px-3 file:py-1 file:text-xs file:font-bold file:text-white"
              />
              {profilePreview ? (
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#d6d6d6] bg-white/70 p-2">
                  <img src={profilePreview} alt="Profile preview" className="h-14 w-14 rounded-full object-cover" />
                  <p className="truncate text-xs text-[#5b5b5b]">{form.profilePic?.name}</p>
                </div>
              ) : null}
            </label>

            <label className="mb-4 block">
              <span className="mb-2 block text-sm text-[#7c7c7c]">Name</span>
              <input
                name="name"
                placeholder="Enter your name"
                onChange={onChange}
                className="w-full border-0 border-b border-[#bababa] bg-transparent px-3 py-2 text-[#3b3b3b] outline-none placeholder:text-[#b5b5b5] focus:border-[#856feb]"
              />
            </label>

            <label className="mb-4 block">
              <span className="mb-2 block text-sm text-[#7c7c7c]">Email</span>
              <input
                name="email"
                type="email"
                placeholder="Enter your email"
                onChange={onChange}
                className="w-full border-0 border-b border-[#bababa] bg-transparent px-3 py-2 text-[#3b3b3b] outline-none placeholder:text-[#b5b5b5] focus:border-[#856feb]"
              />
            </label>

            <label className="mb-2 block">
              <span className="mb-2 block text-sm text-[#7c7c7c]">Password</span>
              <input
                name="password"
                type="password"
                placeholder="Enter password"
                onChange={onChange}
                className="w-full border-0 border-b border-[#bababa] bg-transparent px-3 py-2 text-[#3b3b3b] outline-none placeholder:text-[#b5b5b5] focus:border-[#856feb]"
              />
            </label>

            {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

            <div className="mt-8 flex items-center justify-between gap-4">
              <a href="/login" className="text-xs font-semibold text-[#2b2761] hover:underline">
                Already have account?
              </a>
              <button
                disabled={loading}
                className="rounded-full bg-gradient-to-r from-[#856feb] to-[#160535] px-8 py-2 text-sm font-bold text-white shadow disabled:opacity-70"
              >
                {loading ? "REGISTERING..." : "REGISTER"}
              </button>
            </div>

          </form>
        </div>
      </section>
    </main>
  );
}
