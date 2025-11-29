// src/Context/Provider1.jsx

import React, { createContext, useState } from "react";

// 1) Yeh hai GLOBAL STORE
export const DataContext = createContext(null);

const Provider1 = ({ children }) => {
  // 2) Global data
  const [user, setUser] = useState({                                                                                          
    name: "Suman",
    age: 25
  });

  // 3) Return Provider
  return (
    <DataContext.Provider value={{ user, setUser }}>
      {children}
    </DataContext.Provider>
  );
};

export default Provider1;
