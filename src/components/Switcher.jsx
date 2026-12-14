
import { DarkModeSwitch } from "react-toggle-dark-mode";
import { useDarkside } from "../hooks/useDarkside";

export default function Switcher() {
  const { isDark, toggleTheme } = useDarkside();

  return (
    <DarkModeSwitch
      checked={isDark}
      onChange={toggleTheme}
      size={40}
      moonColor="#ffffff"
      sunColor="#f59e0b"
    />
  );
}
