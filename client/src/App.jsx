import { BrowserRouter, Routes, Route } from "react-router";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Home from "./pages/Home";
import User from "./pages/User";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import { BlogProvider } from "./context/BlogContext";

function App() {
  return (
    <BlogProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Header />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/user" element={<User />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/*" element={<NotFound />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </BlogProvider>
  );
}

export default App;