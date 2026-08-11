import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import BookstoreContainer from "./pages/BookstoreContainer"

const App = () => (
  <BrowserRouter>
  <Router>
    
    <Route path="/" element={ <Home />} />
     <Route path="about" element={ <About />} />
      <Route path="bookstores" element={ <BookstoreContainer/>} />

  </Router>
  </BrowserRouter>
)

export default App

