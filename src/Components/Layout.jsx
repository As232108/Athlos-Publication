import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import FooterT from './FooterT'

function Layout () {
  return (
       <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-grow">
        <Outlet /> {/* This is where child routes render */}
      </main>

      {/* Footer */}
      <Footer />
      <FooterT/>

      
    </div>
  )
}

export default Layout
