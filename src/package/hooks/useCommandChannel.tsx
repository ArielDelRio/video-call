import { useEffect, useCallback } from "react";
import { useVideoCall } from "../context/VideoCall/context";

export interface CommandChannelMessage {
  senderId: string;
  senderName: string;
  text: string;
  timestamp: number;
  msgid: string;
}

export type Listener<T = any> = {
  type: string;
  handler: (data: T, raw: CommandChannelMessage) => Promise<void>;
};

export const useCommandChannelOnMessage = <T = any,>(
  listeners: Listener<T>[] = []
) => {
  const { client } = useVideoCall();

  useEffect(() => {
    if (!client || listeners.length === 0) return;

    const handler = (msg: CommandChannelMessage) => {
      try {
        const data = JSON.parse(msg.text);
        listeners.forEach(({ type, handler }) => {
          if (data?.type === type) {
            handler(data, msg);
          }
        });
      } catch (e) {
        console.error("Invalid command channel message format:", msg.text);
      }
    };

    client.on("command-channel-message", handler);
    return () => {
      client.off("command-channel-message", handler);
    };
  }, [client, listeners]);
};

export const useCommandChannelSendMessage = () => {
  const { commandChannel } = useVideoCall();

  const sendCommand = useCallback(
    async (type: string, payload: any, to?: number) => {
      if (!commandChannel?.client) {
        throw new Error("Command channel is not available");
      }

      const message = JSON.stringify({ type, ...payload });
      await commandChannel.client.send(message, to);
    },
    [commandChannel?.client]
  );

  return { sendCommand };
};
