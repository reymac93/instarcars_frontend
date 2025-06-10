import { redirect } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";

const useWebSocket = ({
  chatID,
  onMessageReceived,
}: {
  chatID: string;
  onMessageReceived: (message: string) => void;
}) => {
  const socketRef = useRef<WebSocket | null>(null);
  const heartbeatIntervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );

  const [isConnected, setIsConnected] = useState(false);

  const connect = useCallback(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      // redirect signin page
      // redirect('/signin')
    }
    if (chatID) {
      socketRef.current = new WebSocket(
        `${process.env.NEXT_PUBLIC_WS_URL}/${chatID}?token=${token}`
      );
      socketRef.current.onopen = () => {
        setIsConnected(true);
        startHeartbeat();
      };

      socketRef.current.onclose = () => {
        setIsConnected(false);
        if (heartbeatIntervalRef.current) {
          clearInterval(heartbeatIntervalRef.current);
        }
        setTimeout(connect, 1000);
      };

      socketRef.current.onmessage = event => {
        const response = JSON.parse(event.data);
        if (response.type === "ping_pong" && response.message === "pong") {
        } else {
          if (response.message) {
            onMessageReceived(response);
          }
        }
      };

      socketRef.current.onerror = error => {
        socketRef.current!.close();
      };
    } else {
      console.log("there is no chatID")
    }
  }, [chatID, onMessageReceived]);

  const startHeartbeat = () => {
    heartbeatIntervalRef.current = setInterval(() => {
      if (socketRef.current!.readyState === WebSocket.OPEN) {
        socketRef.current!.send(JSON.stringify({ type: "ping_pong" }));
      }
    }, 60000); // Send a ping every 60 seconds
  };

  const sendMessage = useCallback((message: string) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(message);
    } else {
      console.log("WebSocket is not open. Unable to send message:", message);
    }
  }, []);

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.close();
      if (heartbeatIntervalRef.current) {
        clearInterval(heartbeatIntervalRef.current);
      }
      setIsConnected(false);
    }
  }, []);

  useEffect(() => {
    connect();
    return () => {
      if (heartbeatIntervalRef.current) {
        clearInterval(heartbeatIntervalRef.current);
      }
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, [connect]);

  return { isConnected, sendMessage, disconnect };
};

export default useWebSocket;
