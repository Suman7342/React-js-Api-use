// src/context/PostDataContext.jsx

import { createContext, useState } from "react";

// 1) Context create kar diya (container)
export const PostDataContext = createContext(null);

// 2) Provider banaya (ye data ko share karega)
export const PostDataProvider = ({ children }) => {
  // Shared data (global)
  const [user, setUser] = useState({
    name: "suman",
    age: 25
  });

  return (
    <PostDataContext.Provider value={{ user, setUser }}>
      {children}
    </PostDataContext.Provider>
  );
};
