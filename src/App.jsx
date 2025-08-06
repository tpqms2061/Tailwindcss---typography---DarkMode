import Article from "./componenets/Article";
import DarkModeToggle from "./componenets/DarkModeToggle";
import DarkText from "./componenets/DarkText";

const App = () => {
  return (
    <div className="bg-red-100 min-h-screen flex justify-center items-center yang-jin">
      <DarkText />
      <DarkModeToggle />
    </div>
  );
};

export default App;
