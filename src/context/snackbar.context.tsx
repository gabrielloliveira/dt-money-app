import { createContext, ReactNode, useContext, useState } from "react";

export type SnackbarMessageType = "error" | "success";

interface NotifyMessageParams {
  message: string;
  type: SnackbarMessageType;
}

export type SnackbarContextType = {
  message: string | null;
  type: SnackbarMessageType | null;
  notify: (params: NotifyMessageParams) => void;
};

const SnackbarContext = createContext({} as SnackbarContextType);

export function SnackbarContextProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<SnackbarMessageType | null>(
    null,
  );

  function notify({ message, type }: NotifyMessageParams) {
    setMessage(message);
    setMessageType(type);
    setTimeout(() => {
      setMessage(null);
      setMessageType(null);
    }, 3000);
  }

  return (
    <SnackbarContext.Provider value={{ message, type: messageType, notify }}>
      {children}
    </SnackbarContext.Provider>
  );
}

export function useSnackbarContext(){
  const context = useContext(SnackbarContext);
  return context;
}
