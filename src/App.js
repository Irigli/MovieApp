import './App.css';
import Form from './components/Form';
import MovieList from './components/MovieList';
import {BrowserRouter, Routes,Route} from 'react-router-dom' 
import NavBar from './components/NavBar';
import Details from './components/Details';
import Edit from './components/Edit';
import AdminDashboard from './components/AdminDashboard';
import Register from './components/Register';
import Login from './components/Login';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path='/' element={<MovieList/>}/>
          <Route path='/form' element={<Form/>}/>
          <Route path='/admin' element={<AdminDashboard/>}/>
          <Route path='/movie/:id' element={<Details/>}/>
          <Route path='/edit/:id' element={<Edit/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/login' element={<Login/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
