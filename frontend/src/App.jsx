import "./App.css";
import WeatherCard from "./components/WeatherCard ";
import { useAuth0 } from "@auth0/auth0-react";

function App() {
  const { loginWithPopup, loginWithRedirect, logout, user, isAuthenticated } =
    useAuth0();
  return (
    <>
      {!isAuthenticated ? (
        <div>
          <h2 className="font-semibold">Please Login to Check Weather</h2>
          <br />
          <br />
          <button onClick={loginWithPopup}>Login</button>
        </div>
      ) : (
        <div className="container mx-auto p-10 ">
          <h1 className="mb-4 font-bold">🌤️ Weather App</h1>

          <div className="py-4 mb-4">
            <input
              type="text"
              className="bg-gray-400 py-2 px-4 rounded-xl mx-2"
            />
            <button>Add City</button>
            <button onClick={logout}>Logout</button>
            <br />
            <br />
          </div>
          <div>
            <WeatherCard />
          </div>
        </div>
      )}
    </>
  );
}

export default App;
