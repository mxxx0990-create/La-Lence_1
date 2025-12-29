import './App.css'
import { Routes, Route } from 'react-router-dom'
import Header from './components/header/Header'
import Home from './pages/home/Home'
import Restaurant from './pages/restaurant/Restourant'
import Holiday from './pages/holiday/Holiday'
import Steaks from './pages/steaks/Steaks'
import Groups from './pages/groups/Groups'
import Private from './pages/private/Private'
import Contacts from './pages/contacts/Contacts'
import Book from './pages/book/Book'
import Footer from './components/footer/Footer'

function App() {


  return (
    <>

      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/restaurant' element={<Restaurant />} />
        <Route path='/holiday' element={<Holiday />} />
        <Route path='/steaks' element={<Steaks />} />
        <Route path='/groups' element={<Groups />} />
        <Route path='/private' element={<Private />} />
        <Route path='/contacts' element={<Contacts />} />
        <Route path='/book' element={<Book />} />
      </Routes>
      <Footer />

    </>
  )
}

export default App
