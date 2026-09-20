"use client";

import { useState } from "react";

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden">
          <button
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
            className="w-full px-6 py-4 text-left font-semibold bg-gray-50 hover:bg-gray-100 transition flex justify-between items-center"
          >
            {item.title}
            <span className={`text-blue-600 transition transform ${openId === item.id ? 'rotate-180' : ''}`}>
              ▼
            </span>
          </button>
          {openId === item.id && (
            <div className="px-6 py-4 bg-white text-gray-700 border-t border-gray-200">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}