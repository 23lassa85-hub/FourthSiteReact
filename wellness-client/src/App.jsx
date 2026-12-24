import { BrowserRouter, Route, Routes } from 'react-router-dom'
import TopBar from './topbar/TopBar'
import LandingView from './landing/LandingView'
import './App.css'

export default function App() {
  return (
    <BrowserRouter>
      <TopBar />
      <Routes>
        <Route path="/" index element={<LandingView />} />
      </Routes>
    </BrowserRouter>
  )
}
