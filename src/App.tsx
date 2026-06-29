import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import CareerRecommendation from './pages/CareerRecommendation';
import InterviewCoach from './pages/InterviewCoach';
import Chatbot from './pages/Chatbot';
import Contact from './pages/Contact';
import ChatbotWidget from './components/ChatbotWidget';
import './App.css'

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
            <Route path="/career-recommendation" element={<CareerRecommendation />} />
            <Route path="/interview-coach" element={<InterviewCoach />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <ChatbotWidget />
      </div>
    </Router>
  )
}

export default App
