import { useLocalStorage } from "../hooks/useLocalStorage";

//
function Settings() {
  //
  const [theme, setTheme] = useLocalStorage("theme", "default");
  const [language, setLanguage] = useLocalStorage("lang", "en");

  //
  return (
    <div>
      <h2>My settings</h2>

      <div>
        <h3>Тема: </h3>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="default">по умолчанию</option>
          <option value="dark">темная</option>
          <option value="light">светлая</option>
        </select>
      </div>

      <div>
        <h3>Язык: </h3>
        <select value={language} onChange={(e) => setLanguage(e.target.value)}>
          <option value="en">english</option>
          <option value="ru">russian</option>
          <option value="de">deutch</option>
        </select>
      </div>

      <p>текущая тема: {theme}</p>
      <p>текущий язык: {language}</p>
    </div>
  );
}

export default Settings;
