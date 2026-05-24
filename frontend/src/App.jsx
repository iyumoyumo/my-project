import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Readnote from "./pages/Readnote";
import MapSearch from "./pages/MapSearch";
import MasterMenu from "./pages/MasterMenu";
import Employee from "./pages/Employee";
import EmployeeList from './pages/EmployeeList';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/readnote" element={<Readnote />} />
        <Route path="/mapsearch" element={<MapSearch />} />
        <Route path="/master" element={<MasterMenu />} />
        <Route path="/employee" element={<Employee />} />
        <Route path="/employees" element={<EmployeeList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
