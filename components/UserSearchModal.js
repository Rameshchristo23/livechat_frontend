"use client";

import { useEffect, useState } from "react";
import { searchUsers } from "../services/userService";
import Avatar from "./Avatar";

export default function UserSearchModal({ open, onClose, onSelect }) {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(async () => {
      const data = await searchUsers(query);
      setUsers(data);
    }, 250);

    return () => clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#071024]/95 p-4 shadow-2xl">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-100">Start new chat</h3>
          <button onClick={onClose} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 hover:bg-white/5">
            Close
          </button>
        </div>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name"
          className="mb-3 h-10 w-full rounded-full border border-white/10 bg-[#030915] px-4 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-sky-500/60"
        />

        <div className="max-h-72 overflow-y-auto">
          {users.map((user) => (
            <button
              key={user._id}
              onClick={() => {
                onSelect(user);
                onClose();
              }}
              className="mb-1 flex w-full items-center gap-3 rounded-xl border border-transparent p-2 text-left hover:border-white/10 hover:bg-white/5"
            >
              <Avatar user={user} />
              <div>
                <p className="font-semibold text-slate-100">{user.name}</p>
                <p className="text-xs text-slate-400">{user.email}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
