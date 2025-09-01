import './App.css';
import Login from './component/Login/Login';
import Home from './component/Home/Home';
import Card from './component/Card/Card'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signup from './component/Signup';
import Savat from "./component/savatcha/savat"
import Saralanganlar from './component/saralanganlar/Saralanganlar'

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* The Navbar component should be always rendered, ideally at the top of the page */}

          <Route path='/' element={<Home />} />
          <Route path='/' element={<Card />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/savat' element={<Savat />} />
          <Route path='/favorite' element={<Saralanganlar />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

