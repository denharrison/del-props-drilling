import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const UserInfo = () => {
  const styles = {
    light: { background: "#fff", color: "#333", border: "1px solid #ccc" },
    dark: { background: "#333", color: "#fff", border: "1px solid #666" },
  };

  const {theme, onToggleTheme} = useContext(ThemeContext);

  return (
    <div style={{ ...styles[theme], padding: 16, borderRadius: 8 }}>
      <p> Привет, пользователь!</p>
      <p>
        Текущая тема: <strong>{theme}</strong>
      </p>
      <button
        onClick={onToggleTheme}
        style={{ marginTop: 8, padding: "4px 12px", cursor: "pointer" }}
      >
        Переключить тему
      </button>
    </div>
  );
};

export default UserInfo