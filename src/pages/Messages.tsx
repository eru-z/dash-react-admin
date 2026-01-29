import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageWrapper } from '../components/PageWrapper';
import { Send } from 'lucide-react';

/* ---------------- TYPES ---------------- */

type Status = 'Online' | 'Away' | 'Offline';

type Conversation = {
  id: number;
  name: string;
  status: Status;
  lastMessage: string;
};

type Message = {
  id: number;
  fromMe: boolean;
  text: string;
};

/* ---------------- DATA ---------------- */

const conversations: Conversation[] = [
  {
    id: 1,
    name: 'Isabella Stone',
    status: 'Online',
    lastMessage: 'Can you review the dashboard?',
  },
  {
    id: 2,
    name: 'Michael Chen',
    status: 'Away',
    lastMessage: 'Pushed the frontend update.',
  },
  {
    id: 3,
    name: 'Sofia Alvarez',
    status: 'Offline',
    lastMessage: 'New design is ready ✨',
  },
];

const statusColor: Record<Status, string> = {
  Online: 'bg-emerald-400',
  Away: 'bg-yellow-400',
  Offline: 'bg-gray-500',
};

/* ---------------- COMPONENT ---------------- */

export default function Messages() {
  const [activeId, setActiveId] = useState<number>(1);
  const [input, setInput] = useState('');

  const activeConversation = conversations.find(
    (c) => c.id === activeId
  );

  const messages: Message[] = [
    { id: 1, fromMe: false, text: 'Hey! Got a minute?' },
    { id: 2, fromMe: true, text: 'Sure — what’s up?' },
    { id: 3, fromMe: false, text: 'Can you check the analytics spike?' },
  ];

  return (
    <PageWrapper>
      {/* 🌌 Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-extrabold tracking-tight">
          Messages
        </h1>
        <p className="mt-2 text-gray-400">
          Real-time conversations with your team.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* 🧾 Conversations */}
        <div className="rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveId(conv.id)}
              className={`w-full text-left p-5 border-b border-white/5 transition
                hover:bg-white/5
                ${activeId === conv.id ? 'bg-white/5' : ''}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-white">
                  {conv.name}
                </h3>
                <span
                  className={`h-2.5 w-2.5 rounded-full ${statusColor[conv.status]}`}
                />
              </div>
              <p className="mt-1 text-sm text-gray-400 truncate">
                {conv.lastMessage}
              </p>
            </button>
          ))}
        </div>

        {/* 💬 Chat */}
        <div className="lg:col-span-2 flex flex-col rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl">
          {/* Header */}
          <div className="border-b border-white/10 p-5">
            <h3 className="font-semibold text-white">
              {activeConversation?.name}
            </h3>
            <p className="text-xs text-gray-400">
              {activeConversation?.status}
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 p-6 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-md rounded-2xl px-4 py-2 text-sm
                  ${msg.fromMe
                    ? 'ml-auto bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                    : 'bg-white/10 text-gray-200'}
                `}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setInput('');
            }}
            className="flex items-center gap-3 border-t border-white/10 p-4"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 rounded-xl bg-white/10 px-4 py-2 text-sm text-white placeholder-gray-400 outline-none"
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 p-2 text-white hover:opacity-90"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </PageWrapper>
  );
}
