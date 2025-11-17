import ImageDetail from './pages/ImageDetail'
import ImageForm from './pages/ImageForm'
import ImageGallery from './pages/ImageGallery'
import { Route, Routes } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

import NavBar from './components/NavBar/NavBar'

function App() {
  
  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/' Component={ImageGallery} />
        <Route path='/upload' Component={ImageForm} />
        <Route path='/images/:id' Component={ImageDetail} />
      </Routes>
    </>
  )
}

export default App
