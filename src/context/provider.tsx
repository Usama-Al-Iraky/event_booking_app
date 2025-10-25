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
  loggedInUserId: string;
  setLoggedInUserId: Dispatch<SetStateAction<string>>;
  eventsFilterValue: string | "new" | "popular";
  SetEventFilterValue: Dispatch<SetStateAction<string | "new" | "popular">>;
};

const Context = createContext<TContextValues>({} as TContextValues);

const Provider: FC<{ children: ReactNode }> = ({ children }) => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loggedInUserId, setLoggedInUserId] = useState<string>("");
  const [eventsFilterValue, SetEventFilterValue] = useState<
    string | "new" | "popular"
  >("");
  return (
    <Context.Provider
      value={{
        loggedIn,
        setLoggedIn,
        loggedInUserId,
        setLoggedInUserId,
        eventsFilterValue,
        SetEventFilterValue,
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
