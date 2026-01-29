import React from 'react'

function HeroSection() {
  return (
      <section class="text-gray-600 body-font font-serif">
  <div class="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center">
    <div class="lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
      <h1 class="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">DO YOU NEED HELP ?
        <br class="hidden lg:inline-block"/>We can fix any problem of your COMPUTER
      </h1>
      <p class="mb-8 leading-relaxed">Our certified technicians can provide service on site, at home, or at the office, with same day service in some cases. Contact us today for all of your computer.Our certified technicians can provide service on site, at home, or at the office, with same day service in some cases. Contact us today for all of your computer  </p>
      <div class="flex justify-center">
        <button class="inline-flex text-white bg-blue-800 border-0 py-2 px-6 focus:outline-none hover:bg-yellow-500 rounded text-lg">Login</button>
        <button class="ml-4 inline-flex text-gray-700 bg-yellow-500 border-0 py-2 px-6 focus:outline-none hover:bg-blue-800 rounded text-lg">Sign In</button>
      </div>
    </div>
    <div class="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
      <img src="public/img1.png" alt="img"/>
    </div>
  </div>
</section>

  )
}

export default HeroSection
