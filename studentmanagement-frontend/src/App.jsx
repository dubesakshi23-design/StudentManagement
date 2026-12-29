
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./components/MainLayout";

import Dashboard from "./pages/Dashboard";
import StudentList from "./pages/StudentList";
import UpdateStudent from "./pages/UpdateStudent";
import AddStudent from "./pages/AddStudent";
import StudentDetails from "./pages/StudentDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>

          <Route path="/" element={<Dashboard />} />

          <Route path="/students" element={<StudentList />} />

          <Route path="/edit-student/:id" element={<UpdateStudent />} />

          <Route path="/add-student" element={<AddStudent />} />

          <Route path="/student-details/:id" element={<StudentDetails />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
