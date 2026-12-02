"use client";

import ReactMarkdown from "react-markdown";

interface ChatMarkdownProps {
  text: string;
  sender: "bot" | "user";
}

export default function ChatMarkdown({ text, sender }: ChatMarkdownProps) {
  return (
    <ReactMarkdown
      components={{
        h1: ({ children }) => (
          <h1 className="text-base font-semibold text-gray-900">
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-sm font-semibold text-gray-800">
            {children}
          </h2>
        ),
        strong: ({ children }) => (
          <span className="font-semibold text-blue-600">
            {children}
          </span>
        ),
        ul: ({ children }) => (
          <ul className="mt-2 space-y-2">{children}</ul>
        ),
        li: ({ children }) => (
          <li className="relative pl-5">
            <span className="absolute left-0 top-[8px] h-1.5 w-1.5 rounded-full bg-current" />
            {children}
          </li>
        ),
        a: ({ href, children }) => {
          const isWhatsapp = href?.includes("wa.me");
          const isApply = href?.includes("apply");

          return (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className={`block w-full rounded-lg px-4 py-2.5 text-center text-sm font-medium shadow-sm transition ${isWhatsapp
                ? "bg-green-500 text-white hover:bg-green-600"
                : isApply
                  ? "bg-[#202124] text-white hover:bg-gray-800"
                  : "text-blue-600 underline"
                }`}
            >
              {children}
            </a>
          );
        },
        p: ({ children }) => (
          <p
            className={`mb-2 last:mb-0 ${sender === "user" ? "text-white" : "text-black"
              }`}
          >
            {children}
          </p>
        ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
}
