"use client";

import Avatar from "./Avatar";

export default function ChatHeader({ selectedUser }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 bg-[#070f1f]/80 px-4 backdrop-blur-xl">
      {selectedUser ? (
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative">
            <Avatar user={selectedUser} className="h-10 w-10" />
            {selectedUser.isOnline ? (
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-[#070f1f] bg-green-400" />
            ) : null}
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-slate-100 md:text-base">{selectedUser.name}</h2>
            <p className="truncate text-xs text-slate-400">
              {selectedUser.isOnline ? "Online" : "Offline"}
            </p>
          </div>
        </div>
      ) : (
        <h2 className="text-sm font-semibold text-slate-300">Select a user to start chatting</h2>
      )}

      {/* <button className="rounded-full border border-white/10 px-2 py-1 text-xs text-slate-300 hover:bg-white/5">v</button> */}
    </header>
  );
}
