"use client";

import { useChannel } from "@/components/ChannelContext";
import { CHANNELS } from "@/data/channels";

export function ChannelSwitcher() {
  const { channel, setChannel } = useChannel();

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="relative grid grid-cols-2 overflow-hidden rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur">
        <div
          className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-gradient-to-r from-brand-500/80 to-brand-400/80 shadow-lg shadow-brand-500/30 transition-all duration-300 ease-out"
          style={{
            width: "calc(50% - 0.5rem)",
            transform: channel === "founder" ? "translateX(0%)" : "translateX(100%)",
          }}
        />

        {(["founder", "enterprise"] as const).map((key) => {
          const c = CHANNELS[key];
          const isActive = channel === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setChannel(key)}
              className={`relative z-10 flex flex-col items-center justify-center gap-0.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
                isActive ? "text-white" : "text-gray-300 hover:text-white"
              }`}
            >
              <span>{c.label}</span>
              <span className={`text-[10px] font-normal ${isActive ? "text-white/70" : "text-gray-400"}`}>
                {c.sublabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
