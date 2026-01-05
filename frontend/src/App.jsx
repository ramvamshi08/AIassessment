
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Student from "./Student"
import Teacher from "./Teacher"

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/student" />} />
        <Route path="/student" element={<Student />} />
        <Route path="/teacher" element={<Teacher />} />
      </Routes>
    </BrowserRouter>
  )
}
