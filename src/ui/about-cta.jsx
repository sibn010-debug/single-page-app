import React from 'react'

function AboutCTA() {
  return (
    <section class="text-gray-600 body-fon font-serif">
  <div class="container px-5 py-24 mx-auto">
    <div class="flex flex-col text-center w-full mb-12">
      <h1 class="sm:text-3xl text-2xl font-medium title-font mb-4 text-gray-900">WS tecnologie mission and vision statement</h1>
      <p class="lg:w-2/3 mx-auto leading-relaxed text-base">WS serves number of customers and attain valunerable presteige among them.The future goals are to maintain the It sector position in degnified way. attain global recognition. we beleive on quality and customer loyalty.</p>
    </div>
    <div class="flex lg:w-2/3 w-full sm:flex-row flex-col mx-auto px-8 sm:space-x-4 sm:space-y-0 space-y-4 sm:px-0 items-end">
      <div class="relative flex-grow w-full">
        <label for="full-name" class="leading-7 text-sm text-gray-600">Full Name</label>
        <input type="text" id="full-name" name="full-name" class="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-blue-800 focus:bg-transparent focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>
      <div class="relative flex-grow w-full">
        <label for="email" class="leading-7 text-sm text-gray-600">Email</label>
        <input type="email" id="email" name="email" class="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-yellow-500 focus:bg-transparent focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"/>
      </div>
      <button class="text-black bg-yellow-500 border-0 py-2 px-8 focus:outline-none hover:bg-blue-800 rounded text-lg">Login</button>
    </div>
  </div>
</section>
  )
}

export default AboutCTA
