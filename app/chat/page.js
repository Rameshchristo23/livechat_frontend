"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../context/authStore";
import { connectSocket, disconnectSocket, getSocket } from "../../lib/socket";
import { getAllUsers } from "../../services/userService";
import { getChatHistory, markMessagesRead, sendChatMessage } from "../../services/messageService";
import ChatHeader from "../../components/ChatHeader";
import Sidebar from "../../components/Sidebar";
import ChatContainer from "../../components/ChatContainer";
import FloatingWidgetButton from "../../components/FloatingWidgetButton";
import UserSearchModal from "../../components/UserSearchModal";
import Avatar from "../../components/Avatar";

export default function ChatPage() {
  const router = useRouter();
  const { user, token, hydrated, hydrateAuth, clearAuth } = useAuthStore();

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const selectedUserRef = useRef(null);

  useEffect(() => {
    hydrateAuth();
  }, [hydrateAuth]);

  useEffect(() => {
    selectedUserRef.current = selectedUser;
  }, [selectedUser]);

  const refreshUsers = useCallback(async () => {
    const data = await getAllUsers();
    setUsers(data);

    if (!selectedUserRef.current && data.length) {
      setSelectedUser(data[0]);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    if (!token || !user) {
      router.push("/login");
      return;
    }

    const socket = connectSocket(user._id);

    socket.on("receiveMessage", (message) => {
      const senderId = message.sender?._id || message.sender;
      const receiverId = message.receiver?._id || message.receiver;
      const active = selectedUserRef.current;

      if (
        active &&
        ((senderId === active._id && receiverId === user._id) ||
          (senderId === user._id && receiverId === active._id))
      ) {
        setMessages((prev) => [...prev, message]);
      }

      refreshUsers();
    });

    socket.on("typing", ({ from }) => {
      setTypingUsers((prev) => (prev.includes(from) ? prev : [...prev, from]));
    });

    socket.on("stopTyping", ({ from }) => {
      setTypingUsers((prev) => prev.filter((id) => id !== from));
    });

    socket.on("messageRead", () => {
      refreshUsers();
    });

    socket.on("userStatus", ({ userId, isOnline }) => {
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, isOnline } : u))
      );
      setSelectedUser((prev) => (prev && prev._id === userId ? { ...prev, isOnline } : prev));
    });

    refreshUsers();

    return () => {
      socket.off("receiveMessage");
      socket.off("typing");
      socket.off("stopTyping");
      socket.off("messageRead");
      socket.off("userStatus");
      disconnectSocket();
    };
  }, [token, user, hydrated, refreshUsers, router]);

  useEffect(() => {
    const loadMessages = async () => {
      if (!selectedUser) return;
      const data = await getChatHistory(selectedUser._id);
      setMessages(data);
      await markMessagesRead(selectedUser._id);
      refreshUsers();
    };

    loadMessages();
  }, [selectedUser?._id, refreshUsers]);

  const onSend = async (payload) => {
    await sendChatMessage(payload);
  };

  const onTyping = (typing) => {
    if (!selectedUser) return;

    const socket = getSocket();
    if (!socket) return;

    if (typing) {
      socket.emit("typing", { to: selectedUser._id, from: user._id });
    } else {
      socket.emit("stopTyping", { to: selectedUser._id, from: user._id });
    }
  };

  const onSelectFromModal = (chatUser) => {
    setSelectedUser(chatUser);
    if (!users.find((u) => u._id === chatUser._id)) {
      setUsers((prev) => [{ ...chatUser, isOnline: Boolean(chatUser.isOnline) }, ...prev]);
    }
  };

  const logout = () => {
    clearAuth();
    router.push("/login");
  };

  if (!hydrated) {
    return <main className="h-screen overflow-hidden bg-[#030915]" />;
  }

  return (
    <main className="h-screen overflow-hidden p-2 md:p-8">
      <div className="mx-auto grid h-full w-full max-w-6xl grid-rows-[64px_1fr] overflow-hidden rounded-2xl border border-white/10 bg-[#020813]/70 shadow-[0_25px_80px_rgba(0,0,0,0.6)] backdrop-blur-2xl">
        <div className="flex items-center justify-between border-b border-white/10 bg-[#040b18]/70 px-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
          </div>
          <div className="flex items-center gap-2">
            {user ? (
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0a1426]/70 px-2 py-1">
                <Avatar user={user} className="h-6 w-6" />
                <span className="max-w-[120px] truncate text-xs text-slate-200">{user.name}</span>
              </div>
            ) : null}
            <button
              onClick={logout}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 hover:bg-white/5"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="grid h-full min-h-0 grid-cols-1 md:grid-cols-[300px_1fr]">
          <Sidebar
            users={users}
            selectedUser={selectedUser}
            onSelect={setSelectedUser}
            onOpenModal={() => setModalOpen(true)}
          />

          <section className="grid h-full min-h-0 grid-rows-[64px_1fr] overflow-hidden">
            <ChatHeader selectedUser={selectedUser} />
            <ChatContainer
              currentUser={user}
              selectedUser={selectedUser}
              messages={messages}
              onSend={onSend}
              onTyping={onTyping}
              typingUsers={typingUsers}
            />
          </section>
        </div>
      </div>

      <FloatingWidgetButton onClick={() => setModalOpen(true)} />
      <UserSearchModal open={modalOpen} onClose={() => setModalOpen(false)} onSelect={onSelectFromModal} />
    </main>
  );
}
