
import React from 'react'

function Gallery() {
  return (
    <section class="text-gray-600 body-font font-serif">
  <div class="container px-5 py-24 mx-auto flex flex-wrap">
    <div class="flex w-full mb-20 flex-wrap">
      <h1 class="sm:text-3xl text-2xl font-medium title-font text-gray-900 lg:w-1/3 lg:mb-0 mb-4">IT Problem Management Solutions</h1>
      <p class="lg:pl-6 lg:w-2/3 mx-auto leading-relaxed text-base">You can join us for our quarterly or annual maintenance packages. Our system engineers and technicians are well trained and fully equipped to provide the necessary maintenance and system health checks. We provide details reports on the maintenance and health checks.</p>
    </div>
    <div class="flex flex-wrap md:-m-2 -m-1">
      <div class="flex flex-wrap w-1/2">
        <div class="md:p-2 p-1 w-1/2">
          <img alt="gallery1" class="w-full object-cover h-full object-center block" src="public/gallery1.png"/>
        </div>
        <div class="md:p-2 p-1 w-1/2">
          <img alt="gallery2" class="w-full object-cover h-full object-center block" src="public/gallery 2.png"/>
        </div>
        <div class="md:p-2 p-1 w-full">
          <img alt="gallery3" class="w-full h-full object-cover object-center block" src="public/gallery 3.png"/>
        </div>
      </div>
      <div class="flex flex-wrap w-1/2">
        <div class="md:p-2 p-1 w-full">
          <img alt="gallery b" class="w-full h-full object-cover object-center block" src="public/galleryb.png"/>
        </div>
        <div class="md:p-2 p-1 w-1/2">
          <img alt="gallery 2b" class="w-full object-cover h-full object-center block" src="public/galler 2b.png"/>
        </div>
        <div class="md:p-2 p-1 w-1/2">
          <img alt="gallery 3b" class="w-full object-cover h-full object-center block" src="public/gllery 3b.png"/>
        </div>
      </div>
    </div>
  </div>
</section>
  )
}

export default Gallery
