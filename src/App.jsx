import { BrowserRouter, Route, Routes } from "react-router-dom";
import Counter from "./component/Counter";
import Register from "./component/Register";
import Login from "./component/Login";
import UserManagement from "./pages/UserManagement";
import Locations from "./pages/Locations";  // add this import

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/counter" element={<Counter />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/locations" element={<Locations />} />  // add this route
      </Routes>
    </BrowserRouter>
  );
}

export default App;