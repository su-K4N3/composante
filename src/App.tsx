import "./App.css";
import MiddleNavbar from "./common-components/navbar/MiddleNavbar";
import LandingPage from "./pages/landing-page/LandingPage";
import MyProjects from "./pages/my-projects/MyProjects";

function App() {
  return (
    <div className="mx-auto w-full max-w-7xl">
      <LandingPage />
      <MiddleNavbar />
      <MyProjects />
    </div>
  );
}

export default App;
