// import logo from "./logo.svg";
import "./App.css";
import {  BrowserRouter as Router } from "react-router";
import Navigation from "./Navigation/Navigation";
import { Provider } from "react-redux";
import store from "./Store/Store";

function App() {
  return (
    <>
      <Provider store={store}>
        <Router>
          <Navigation />
        </Router>
      </Provider>
    </>
  );
}

export default App;
