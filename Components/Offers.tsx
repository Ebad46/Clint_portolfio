import Image from 'next/image'
import react, { useEffect } from 'react'
import AOS from "aos";
import "aos/dist/aos.css";
import C1 from './C1'

function Offers (){
    useEffect(() => {
        AOS.init({
          duration: 800,
          offset: 160,
          once: false,
          mirror: true,
        });
      }, []);

    return (
      <div className="bg-gray-900 mt-32">
        <div className="text-center text-blue-600 brightness-200 text-2xl">
          What I Offer
        </div>
        <div className="sm:text-5xl text-center text-3xl mb-8">
          PDI • Modisoft • CStore
        </div>

      </div>
    )
}

export default Offers