import React from 'react'

const MiddlePart = () => {
  return (
    <>
    <div className=''>
      <div className=" pt-24 px-6 flex flex-col items-center text-center">
        {/* Heading 1st */}
       <h1 class="mt-15 relative z-10 text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-cyan-400 bg-[length:200%_auto] animate-[gradientShift_4s_ease-in-out_infinite]">
      Athlos Publication
    </h1>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mt-30 font-bold text-blue-800 break-words max-w-4xl mx-auto">
          We Publish , The World Reads
        </h1>

        {/* Paragraph  1st(4 lines only) */}
        <p className="mt-10 font-bold text-black-800 break-words max-w-4xl mx-auto line-clamp-4">
          Athlos Publication is a leading journal publisher based in Gorakhpur,UP, India. We offer researchers and academics the opportunity to publish peer-reviewed articles in over 50 high-quality ISSN approved journals covering a wide range of disciplines. Join authors from around the world in sharing your research with a global audience.
        </p>
      </div>
      <div className="flex flex-col items-center mt-8 px-6 text-center">
        {/* Buttons view jouranal list and expire button */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button className="px-6 py-3 border-2 border-blue-600 rounded-lg text-blue-600 font-semibold hover:bg-blue-800 hover:text-white transition transform hover:scale-105 w-full sm:w-auto">
            View Journal List
          </button>
          <button className="px-6 py-3 border-2 border-red-600 rounded-lg text-red-600 font-semibold hover:bg-red-600 hover:text-white transition transform hover:scale-105 w-full sm:w-auto">
            Expire
          </button>
        </div>

        {/* Text Below Buttons */}
        <div3 className="mt-6 text-gray-800 max-w-2xl">
          
         
          {/* publisher images  */}
          <div className="flex flex-wrap justify-center items-center gap-2 mt-8 px-6">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2aB708W7zQ-nT1ltyXF79Rnle9AxPJWC0wg&s" alt="Acadmena" className="h-25  object-contain" />
            <img src="https://mma.prnewswire.com/media/1159266/Clarivate_Logo_v1.jpg?p=facebook" alt="Clarivate" className="h-15 object-contain" />
            <img src="https://pub.mdpi-res.com/announcement/7051.png?1759142008?v=1741968194" alt="ResearchGate" className="h-13 object-contain" />
            <img src="https://d329ms1y997xa5.cloudfront.net/accounts/193862/images/Google_scholar.jpg" alt="Google Scholar" className="h-15 object-contain" />
          </div>
        </div3>
        {/* image ke niche ka section */}
        <div>
          <p>And more such leading platforms are our indexing partners</p>
          {/* Journal List */}
          <h2 className='mt-25 text-4xl font-bold text-blue-800'>Journal List</h2>
          {/* Journal List ka text */}
          <p className='mt-10 break-words-10'>Explore our range of journals across various fields and choose the ones that best align with your research and publishing goals.</p>

          
        </div>




      </div>
      </div>

    </>
  )
}

export default MiddlePart;
