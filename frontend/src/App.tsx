import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import ModuleIntro from "./pages/ModuleIntro";
import SimulationPage from "./pages/SimulationPage";
import QuizPage from "./pages/QuizPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/module/:topicId" element={<ModuleIntro />} />
          <Route path="/simulation/:topicId" element={<SimulationPage />} />
          <Route path="/quiz/:topicId" element={<QuizPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
