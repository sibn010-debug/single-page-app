import React from 'react'
import { Link } from 'react-router-dom'

function NavbarComponent() {
  return (
    <div>
      <header class="text-gray-600 body-font font-serif">
  <div class="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
    <a class="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0">
     <img src="public/logo.svg" alt="logo"class="w-10 h-10 object-contain" />
      <span class="ml-3 text-xl">WS Technologie</span>
    </a>
    <nav class="md:ml-auto md:mr-auto flex flex-wrap items-center text-base  justify-center">
      <Link to='/home' class="mr-5 hover:text-blue-900">Home</Link>
      <Link to='/aboutus' class="mr-5 hover:text-blue-900">About Us</Link>
      <Link to='/services' class="mr-5 hover:text-blue-900">Services</Link>
      <Link to='/contactus' class="mr-5 hover:text-blue-900">Contact Us</Link>
    </nav>
    <button class="inline-flex items-center bg-yellow-500 border-0 py-1 px-3 focus:outline-none hover:bg-gray-300 rounded text-base mt-4 md:mt-0">Login
      <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" class="w-4 h-4 ml-1" viewBox="0 0 24 24">
        <path d="M5 12h14M12 5l7 7-7 7"></path>
      </svg>
    </button>
  </div>
</header>
    </div>
  )
}

export default NavbarComponent
