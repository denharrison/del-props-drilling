import './App.css'
import { useState } from 'react';
import Page from './Page';
import { ThemeContext } from './ThemeContext';


function App() {
  const [theme, setTheme] = useState("light");

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };


  return (
    <ThemeContext.Provider value={{theme, onToggleTheme: handleToggleTheme,}}>
      <div style={{ padding: 20, fontFamily: "sans-serif" }}>
        <h1>Prop Drilling Example</h1>
        <p style={{ color: "#888", marginBottom: 16 }}>
          theme и onToggleTheme пробрасываются через 4 уровня!
        </p>
        <Page />
      </div>
    </ThemeContext.Provider>
  );
  
}

export default App