"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import type { ChannelKey } from "@/data/channels";

type ChannelContextValue = {
  channel: ChannelKey;
  setChannel: (c: ChannelKey) => void;
};

const ChannelContext = createContext<ChannelContextValue>({
  channel: "founder",
  setChannel: () => {},
});

export function ChannelProvider({ children }: { children: ReactNode }) {
  const [channel, setChannel] = useState<ChannelKey>("founder");
  return (
    <ChannelContext.Provider value={{ channel, setChannel }}>
      {children}
    </ChannelContext.Provider>
  );
}

export function useChannel() {
  return useContext(ChannelContext);
}
