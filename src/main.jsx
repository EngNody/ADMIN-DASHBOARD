import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import App from "./App";        // ملف الـ Root الأساسي
import Dashboard from "./pages/Dashboard/Dashboard"; // مثال لصفحة داخلية
import Team from "./pages/Team/Team.jsx";
import Contacts from "./pages/Contacts/Contacts";
import Invoices from "./pages/Invoices/Invoices";
import Person from "./pages/Person/Person";
import Calendar from "./pages/Calendar/Calendar";
import Help from "./pages/Help/Help";
import BarChart from "./pages/BarChart/BarChart";
import PieChart from "./pages/PieChart/PieChart";
import Time from "./pages/Time/Time";
import Map from "./pages/Map/Map.jsx";


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index element={<Dashboard />} /> 
      <Route path="/Team" element={<Team/>} /> 
      <Route path="/Contacts" element={<Contacts/>} /> 
      <Route path="/Invoices" element={<Invoices/>} /> 
      <Route path="/Person" element={<Person/>} /> 
      <Route path="/Calendar" element={<Calendar/>} /> 
      <Route path="/Help" element={<Help/>} /> 
      <Route path="/BarChart" element={<BarChart/>} /> 
      <Route path="/PieChart" element={<PieChart/>} /> 
      <Route path="/Time" element={<Time/>} /> 
      <Route path="/Map" element={<Map/>} /> 
      {/* تقدر تضيف باقي الصفحات هنا */}
    </Route>
  )
);


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);