import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Compiler from "./pages/compiler";
import MCQ from "./pages/mcq";
import Flashcard from "./pages/flashcard";
import Notepad from "./pages/notepad";
import StudyMaterial from "./pages/studyMaterial";
import Videos from "./pages/vdosSection";
import YoutubeVideos from "./pages/utubevdo";
import Calculator from "./pages/calculator";
import Login from "./pages/login";
import Signup from "./pages/signup";

import "./App.css";
import TopicsByBoard from "./pages/TopicsByBoard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/compiler" element={<Compiler />} />
        <Route path="/mcq" element={<MCQ />} />
        <Route path="/flashcard" element={<Flashcard />} />
        <Route path="/notepad" element={<Notepad />} />
        <Route path="/study" element={<StudyMaterial />} />
         <Route path="/boards" element={<TopicsByBoard/>} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/youtube-videos" element={<YoutubeVideos />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}
