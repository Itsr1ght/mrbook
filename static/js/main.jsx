/** @jsx h */

import { h, render } from "preact";
import { Router, Route, LocationProvider } from "preact-iso";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import NotFound from "./pages/NotFound.jsx";
import Login from "./pages/Login.jsx";

// App layout + routing
function App() {
  return (
    <div class="flex min-h-screen flex-col bg-slate-950 text-white">
      <Header />

      <main class="flex-1">
        <Router>
          <Route path="/" component={Home} />
          <Route path="/books" component={Books} />
          <Route path="/login" component={Login} />
          <Route default component={NotFound} />
        </Router>
      </main>

      <Footer />
    </div>
  );
}

render(
  <LocationProvider>
    <App />
  </LocationProvider>,
  document.getElementById("app"),
);
