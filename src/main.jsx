import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import "./index.css";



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
import Geography from "./pages/Map/Geography.jsx";
import LineChart from "./pages/Line/LineChart";
import NotFound from "./pages/notfound/Notfound";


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
      <Route path="/LineChart" element={<LineChart/>} /> 
      <Route path="/Geography" element={<Geography/>} /> 
      {/* path="/Geography" correct*/}
      {/* path="Geography" correct*/}
      {/* تقدر تضيف باقي الصفحات هنا */}


       <Route path="*" element={<NotFound/>} /> 

    </Route>
  )
);


// لمنع تحذيرات مكتبه nivo داخل console
const consoleError = console.error;
console.error = (...args) => {
  if (
    typeof args[0] === "string" &&
    args[0].includes("Support for defaultProps will be removed")
  ) {
    return; // تجاهل التحذير ده فقط
  }
  consoleError(...args);
};


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);