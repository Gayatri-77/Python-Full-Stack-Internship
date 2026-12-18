import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Students from "./pages/Students";
import StudentDetails from "./pages/StudentDetails";
import Contact from "./pages/Contact";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

export default function App() {
    return (
        <>
            <Header title="Student Portal" />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Home title="A simple space to manage student information." description="Explore the pages, view student details, and try the registration form." />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/students" element={<Students />} />
                    <Route path="/students/:studentId" element={<StudentDetails />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer label="React application" />
        </>
    );
}
