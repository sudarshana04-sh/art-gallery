import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Portraits from "./pages/Portraits";
import Keychains from "./pages/Keychains";
import Bookmarks from "./pages/Bookmarks";
import Signup from "./pages/Signup";
import MyAccount from "./pages/MyAccount";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/collection/portraits" element={<Portraits />} />
<Route path="/collection/keychains" element={<Keychains />} />
<Route path="/collection/bookmarks" element={<Bookmarks />} />
<Route path="/signup" element={<Signup />} />
<Route path="/account" element={<MyAccount />} />
<Route path="/cart" element={<Cart />} />
<Route
  path="/wishlist"
  element={<Wishlist />}
/>
<Route path="/profile" element={<Profile />} />

<Route
  path="/admin/login"
  element={<AdminLogin />}
/>

<Route
  path="/admin"
  element={<AdminDashboard />}
/>

<Route
  path="/admin/dashboard"
  element={<AdminDashboard />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;