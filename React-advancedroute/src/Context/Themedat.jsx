import { createContext, useState } from "react";

// Step 1: Create Context
export const PostDataContext = createContext();


// Step 2: Make Provider Component
const Themedat = (props) => {
    const [theme, setTheme] = useState("green")
  return (
    <PostDataContext.Provider value={[theme,setTheme]}>
      {props.children}
    </PostDataContext.Provider>
  );
};

export default Themedat;
