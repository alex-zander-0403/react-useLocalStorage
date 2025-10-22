import { useLocalStorage } from "./hooks/useLocalStorage";
import Settings from "./components/Settings";
import "./App.css";

//
function App() {
  //
  const [name, handleSetName, handleRemoveName] = useLocalStorage(
    "name",
    "guest"
  );

  //
  return (
    <>
      <div className="main-block">
        <h1>{name ? `Hello, ${name}!` : "Hello, world!"}</h1>
        <input
          type="text"
          value={name}
          onChange={(e) => handleSetName(e.target.value)}
        />
        <button onClick={handleRemoveName}>очистить</button>
      </div>
      <Settings />
    </>
  );
}

export default App;
