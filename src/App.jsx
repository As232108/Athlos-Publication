import React from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import MiddlePart from './Components/MiddlePart'
import { Route, Routes } from 'react-router-dom'
import Contact from './Components/Contact.jsx'
import Layout from './Components/layout.jsx'
import JournalPage from './Components/JournalPage.jsx'
import PaymentPage from './Components/PaymentPage.jsx'
import TermsAndConditions from './Components/TermsAndConditions.jsx'
import PrivacyPolicy from './Components/PrivacyPolicy.jsx'
import OpenAccessPolicy from './Components/OpenAccessPolicy.jsx'
import RefundCancellationPolicy from './Components/RefundCancellationPolicy.jsx'
import Footer from './Components/Footer.jsx'
import JournalsDetail from './Components/JournalsDetail.jsx'

function App() {

  return (
    <>

      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<MiddlePart />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/journal' element={<JournalPage />} />
          <Route path='/payment' element={<PaymentPage />} />
          <Route path='/terms-and-conditions' element={<TermsAndConditions />} />
          <Route path='/privacy-policy' element={<PrivacyPolicy />} />
          <Route path='/open-access-policy' element={<OpenAccessPolicy/>} />
          <Route path='/refund-policy' element={<RefundCancellationPolicy/>} />
                    <Route path='/journals-detail' element={<JournalsDetail/>} />


          <Route path='/payment' element={''} />



        </Route>


      </Routes>

      {/* <Navbar></Navbar>
     <MiddlePart></MiddlePart>
     <Footer></Footer> */}

    </>
  )
}

export default App