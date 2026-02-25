"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Avatar from "./Avatar";

const formatTime = (date) =>
  new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

export default function ChatContainer({ currentUser, selectedUser, messages, onSend, onTyping, typingUsers }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const messagesWrapRef = useRef(null);
  const endRef = useRef(null);
  const isInitialScrollRef = useRef(true);

  const isTyping = useMemo(() => {
    if (!selectedUser) return false;
    return typingUsers.includes(selectedUser._id);
  }, [typingUsers, selectedUser]);

  useEffect(() => {
    setText("");
    setImage(null);
    setImagePreview("");
    isInitialScrollRef.current = true;
  }, [selectedUser?._id]);

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: isInitialScrollRef.current ? "auto" : "smooth" });
    if (messages.length > 0) {
      isInitialScrollRef.current = false;
    }
  }, [messages, isTyping]);

  useLayoutEffect(() => {
    if (!messagesWrapRef.current) return;
    if (!isInitialScrollRef.current) return;

    const el = messagesWrapRef.current;
    el.scrollTop = el.scrollHeight;
  }, [messages]);

  const submit = async (e) => {
    e.preventDefault();
    if (!selectedUser) return;
    if (!text.trim() && !image) return;

    await onSend({ receiver: selectedUser._id, message: text, image });
    setText("");
    setImage(null);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview("");
    onTyping(false);
  };

  const onImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const removeSelectedImage = () => {
    setImage(null);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
    setImagePreview("");
  };

  if (!selectedUser) {
    return (
      <div className="grid h-full min-h-0 place-items-center bg-[#050b16]/70">
        <p className="text-sm text-slate-400">Pick a user from the left panel</p>
      </div>
    );
  }

  if (!currentUser?._id) {
    return (
      <div className="grid h-full min-h-0 place-items-center bg-[#050b16]/70">
        <p className="text-sm text-slate-400">Loading chat...</p>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden bg-[#040b18]/75">
      <div ref={messagesWrapRef} className="relative min-h-0 flex-1 overflow-y-auto px-3 py-4 md:px-8">
        <div className="mb-7 text-center">
          <div className="mx-auto mb-3 flex w-fit items-center justify-center rounded-full border border-white/10 bg-white/5 p-1">
            <Avatar user={selectedUser} className="h-14 w-14" />
          </div>
          <h3 className="text-xl font-semibold text-slate-100">{selectedUser.name}</h3>
          <p className="mt-1 text-xs text-slate-400">Start chatting now</p>
        </div>

        <div className="space-y-3">
          {messages.map((msg) => {
            const senderId = msg.sender?._id || msg.sender;
            const mine = senderId === currentUser._id;
            return (
              <div key={msg._id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[78%] ${mine ? "items-end" : "items-start"} flex flex-col`}>
                  <div
                    className={`rounded-2xl px-3 py-2 text-sm shadow ${
                      mine
                        ? "rounded-br-md bg-blue-600 text-white"
                        : "rounded-bl-md border border-white/10 bg-[#0a1528] text-slate-100"
                    }`}
                  >
                    {!mine ? (
                      <div className="mb-2 flex items-center gap-2">
                        <Avatar user={selectedUser} className="h-5 w-5" />
                        <span className="text-[10px] font-semibold text-slate-400">{selectedUser?.name}</span>
                      </div>
                    ) : null}
                    {msg.message ? <p className="leading-5">{msg.message}</p> : null}
                    {msg.image ? (
                      <img
                        src={`${process.env.NEXT_PUBLIC_SOCKET_URL}${msg.image}`}
                        alt="shared"
                        className="mt-2 max-h-64 rounded-lg border border-white/10"
                      />
                    ) : null}
                  </div>
                  <span className="mt-1 px-1 text-[10px] text-slate-500">{formatTime(msg.createdAt)}</span>
                </div>
              </div>
            );
          })}

          {isTyping ? (
            <div className="flex justify-start">
              <div className="rounded-xl border border-white/10 bg-[#0a1528] px-3 py-2 text-xs text-slate-300">
                {selectedUser.name} is typing...
              </div>
            </div>
          ) : null}
          <div ref={endRef} />
        </div>
      </div>

      <form onSubmit={submit} className="border-t border-white/10 bg-[#070f1f]/90 p-3 md:p-4">
        {image ? (
          <div className="mb-3 flex items-center gap-3 rounded-xl border border-white/10 bg-[#030915] p-2">
            {imagePreview ? (
              <img src={imagePreview} alt="selected preview" className="h-12 w-12 rounded-lg object-cover" />
            ) : null}
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-slate-200">{image.name}</p>
              <p className="text-[10px] text-slate-500">Ready to send</p>
            </div>
            <button
              type="button"
              onClick={removeSelectedImage}
              className="rounded-full border border-white/10 px-2 py-1 text-[10px] text-slate-300 hover:bg-white/5"
            >
              Remove
            </button>
          </div>
        ) : null}
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#030915] px-3 py-2">
          <input
            value={text}
            onChange={(e) => {
              const val = e.target.value;
              setText(val);
              onTyping(Boolean(val.trim()));
            }}
            placeholder="Text message"
            className="h-8 flex-1 bg-transparent px-1 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
          />
          <label className="cursor-pointer rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 hover:bg-white/5">
            Image
            <input
              type="file"
              accept="image/*"
              onChange={onImageChange}
              className="hidden"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
