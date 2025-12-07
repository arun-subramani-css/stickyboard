import { createContext, useContext } from 'react';

// Context for global state
export const AppContext = createContext();

export const useApp = () => useContext(AppContext);

