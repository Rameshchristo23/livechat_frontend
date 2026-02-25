"use client";

export default function Avatar({ user, className = "" }) {
  const initial = (user?.name?.[0] || "?").toUpperCase();

  if (user?.profilePic) {
    const src = `${process.env.NEXT_PUBLIC_SOCKET_URL}${user.profilePic}`;
    return <img src={src} alt={user.name} className={`h-10 w-10 rounded-full object-cover ring-1 ring-white/10 ${className}`} />;
  }

  return (
    <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-blue-700 text-sm font-bold text-white ring-1 ring-white/20 ${className}`}>
      {initial}
    </div>
  );
}
