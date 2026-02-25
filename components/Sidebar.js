"use client";

import { useMemo, useState } from "react";
import Avatar from "./Avatar";

const formatTime = (date) =>
  new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

export default function Sidebar({ users, selectedUser, onSelect, onOpenModal }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return users;
    return users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase()));
  }, [users, query]);

  return (
    <aside className="flex h-full min-h-0 w-full flex-col overflow-hidden border-r border-white/10 bg-[#0a1426]/85 backdrop-blur-2xl">
      <div className="border-b border-white/10 p-3">
        <div className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="h-9 flex-1 rounded-full border border-white/10 bg-[#050b16] px-3 text-sm text-slate-200 placeholder:text-slate-500 outline-none focus:border-sky-500/60"
          />
          <button
            onClick={onOpenModal}
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-[#050b16] text-slate-200 hover:bg-white/5"
          >
            +
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2">
        {filtered.map((user) => {
          const isActive = selectedUser?._id === user._id;
          return (
            <button
              key={user._id}
              onClick={() => onSelect(user)}
              className={`mb-1 flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition ${
                isActive ? "bg-sky-500/20" : "hover:bg-white/5"
              }`}
            >
              <div className="relative">
                <Avatar user={user} className="h-9 w-9" />
                {user.isOnline ? (
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-[#0a1426] bg-green-400" />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-slate-100">{user.name}</p>
                  <span className="text-[10px] text-slate-500">
                    {user.lastMessage?.createdAt ? formatTime(user.lastMessage.createdAt) : ""}
                  </span>
                </div>
                <p className="truncate text-xs text-slate-400">
                  {user.lastMessage?.message || (user.lastMessage?.image ? "Image" : "No messages yet")}
                </p>
              </div>
              {user.unreadCount > 0 ? (
                <span className="rounded-full bg-blue-500 px-2 py-0.5 text-[10px] font-bold text-white">
                  {user.unreadCount}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
