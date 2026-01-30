import "./App.css";
import "./index.css";
import Title from "./components/Title/Title";
import Tamam from "./components/Tamam/Tamam";
import Names from "./components/Names/Names";

function App() {
  return (
    <div className="Home">
      <Title />
      <Tamam />
      <Names />
    </div>
  );
}

export default App;
