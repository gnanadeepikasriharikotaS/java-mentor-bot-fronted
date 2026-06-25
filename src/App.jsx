import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import ChatPage from "./pages/ChatPage";
import QuizPage from "./pages/QuizPage";
import RoadmapPage from "./pages/RoadmapPage";
import CodeReviewPage from "./pages/CodeReviewPage";
import InterviewPage from "./pages/InterviewPage";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/chatpage" element={<ChatPage />} />
            <Route path="/codereview" element={<CodeReviewPage />} />
            <Route path="/interview" element={<InterviewPage />} />
            <Route path="/quizpage" element={<QuizPage />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;