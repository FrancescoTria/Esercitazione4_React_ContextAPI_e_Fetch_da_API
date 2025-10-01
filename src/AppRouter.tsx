import { Routes, Route } from "react-router-dom";
import Meals from "./components/Meals";
import APIproduct from "./pages/APIproduct";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import PrivateRoute from "./Routes/PrivateRoute";
import PublicRoute from "./Routes/PublicRoute";
import Products from "./pages/Products";
import Merch from "./pages/Merch";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Meals />} />
      <Route path="/APIproducts/:id" element={<APIproduct />} />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />
      <Route path="/products" element={<Products />} />
      <Route path="/merch" element={<Merch />} />
    </Routes>
  );
}
