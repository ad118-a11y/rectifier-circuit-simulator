import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import HalfWaveRectifier from './pages/HalfWaveRectifier'
import FullWaveRectifier from './pages/FullWaveRectifier'
import BridgeRectifier from './pages/BridgeRectifier'
import FilterAnalysis from './pages/FilterAnalysis'
import Comparison from './pages/Comparison'
import About from './pages/About'

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/half-wave" element={<HalfWaveRectifier />} />
            <Route path="/full-wave" element={<FullWaveRectifier />} />
            <Route path="/bridge" element={<BridgeRectifier />} />
            <Route path="/filter" element={<FilterAnalysis />} />
            <Route path="/comparison" element={<Comparison />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}
