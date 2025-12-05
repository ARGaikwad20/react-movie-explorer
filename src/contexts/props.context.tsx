import type { PropsContextType } from "@models";
import { createContext, useState, type ReactNode } from "react";

const PropsContext = createContext<PropsContextType>({
  searchTerm: "",
  setSearchTerm: function (): void {},
  errMsg: "",
  setErrMsg: function (): void {},
  isLoading: false,
  setIsLoading: function (): void {},
});

export const PropsProvider = ({ children }: { children: ReactNode }) => {
  const [searchTerm, SetSearchTerm] = useState<string>("");
  const [errMsg, SetErrMsg] = useState<string>("");
  const [isLoading, SetIsLoading] = useState<boolean>(false);

  const contextValues: PropsContextType = {
    searchTerm,
    setSearchTerm: SetSearchTerm,
    errMsg,
    setErrMsg: SetErrMsg,
    isLoading,
    setIsLoading: SetIsLoading,
  };

  return (
    <PropsContext.Provider value={contextValues}>
      {children}
    </PropsContext.Provider>
  );
};

export default PropsContext;
