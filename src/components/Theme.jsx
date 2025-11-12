import { useContext } from "react";
import ThemeContext from "../context/ThemeContext.jsx";
import styles from "../styles/Theme.module.css";

function Theme() {
  const { theme, switchTheme } = useContext(ThemeContext);

  return (
    <div className={styles.theme}>
      <div className={styles.theme__inner_wrapper}>
        <h1 className={styles.theme__title}>Сменить тему</h1>
        <button
          onClick={() => {
            switchTheme();
          }}
          className={styles.theme__button}
        >
          Сменить тему
        </button>
      </div>
    </div>
  );
}

export default Theme;
