
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import AllBooks from './pages/AllBooks'
import Contact from './pages/Contact'
import Auth from './pages/Auth'
import PNF from './pages/PNF'
import { ToastContainer } from 'react-toastify'
import Loader from './components/Loader'
import { useState } from 'react'
import Profile from './pages/Profile'
import Careers from './pages/Careers'
import ViewSingle from './pages/viewSingle'
import AdminBook from './admin/Pages/AdminBook'
import AdminHome from './admin/Pages/AdminHome'
import AdminSettings from './admin/Pages/AdminSettings'
import AdminCareer from './admin/Pages/AdminCareer'
import AdminApplications from './admin/Pages/AdminApplications'
import PaymentFailure from './components/PaymentFailure'
import PaymentSuccess from './components/PaymentSuccess'


function App() {
  // flag to show home

  const [showHome, setShowHome] = useState(false)

  setTimeout(() => {
    // displaying home only after 5 seconds
    setShowHome(true)

  }, 5000)


  return (
    <>

      <Routes>
        <Route path='/' element={showHome ? <Home /> : <Loader />} />
        <Route path='/' element={<Home />} />
        <Route path='/allBooks' element={<AllBooks />} />
        <Route path='/careers' element={<Careers />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='profile' element={<Profile />} />
        <Route path='/register' element={<Auth insideRegister={true} />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/view/:id' element={<ViewSingle />} />
        <Route path='/admin-books' element={<AdminBook />} />
        <Route path='/admin-home' element={<AdminHome />} />
        <Route path='/admin-settings' element={<AdminSettings />} />
        <Route path='/admin-careers' element={<AdminCareer />} />
        <Route path='/admin-applications' element={<AdminApplications/>} />
        <Route path='/payment-sucess' element={<PaymentSuccess/>} />
          <Route path='/payment-failure' element={<PaymentFailure/>} />

        <Route path='/*' element={<PNF />} />
      </Routes>
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  )
}

export default App
