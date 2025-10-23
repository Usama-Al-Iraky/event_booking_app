import {
  createContext,
  Dispatch,
  FC,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";

type TContextValues = {
  loggedIn: boolean;
  setLoggedIn: Dispatch<SetStateAction<boolean>>;
  loggedInUserId: number;
  setLoggedInUserId: Dispatch<SetStateAction<number>>;
};

const Context = createContext<TContextValues>({} as TContextValues);

const Provider: FC<{ children: ReactNode }> = ({ children }) => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loggedInUserId, setLoggedInUserId] = useState<number>(0);
  return (
    <Context.Provider
      value={{
        loggedIn,
        setLoggedIn,
        loggedInUserId,
        setLoggedInUserId,
      }}
    >
      {children}
    </Context.Provider>
  );
};
const useProvider = () => {
  const contextValue = useContext(Context);
  return contextValue;
};
export { Provider, useProvider };
