// app/context/RequestModalContext.jsx
import { createContext, useContext, useState } from "react";

const RequestModalContext = createContext();

export const RequestModalProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  return (
    <RequestModalContext.Provider value={{ open, setOpen }}>
      {children}
    </RequestModalContext.Provider>
  );
};

export const useRequestModal = () => useContext(RequestModalContext);
