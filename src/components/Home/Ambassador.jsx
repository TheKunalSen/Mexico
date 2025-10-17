import React from 'react';
import { CheckCircle, User, ArrowRight } from 'lucide-react';
import ambasa from "../../assets/Ambassador.png"

function Ambassador() {

  

  return (
    <div className="my-20">
      <div className="max-w-6xl mx-auto ">
        <div className="flex gap-10 items-center justify-between h-[500px] max-h-[700px]">
          {/* Left Card */}
          <div className="bg-gradient-to-b from-blue-900 to-blue-800 rounded-3xl p-3 w-[900px] max-w-[1000px]">
            <div className="">
              <img 
                src= {ambasa} 
                alt="Dr. Pankaj Sharma"
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>
            
            <div className="text-white text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <h2 className="text-2xl font-bold">Dr. Pankaj Sharma</h2>
                <CheckCircle className="text-green-400" size={24} fill="currentColor" />
              </div>
              
              <p className="text-blue-200 text-sm mb-2">Ambassador of India to Mexico</p>
              <p className="text-blue-200 text-sm mb-6">High Commissioner of India to Belize</p>
              
              <button className="bg-white text-blue-900 px-6 py-3 rounded-full font-semibold flex items-center gap-2 mx-auto hover:bg-gray-100 transition">
                <User size={20} />
                Ambassador Profile
              </button>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-between h-full">
            <div>
            <h1 className="text-4xl font-semibold text-[#1C2B78] mb-6">
              Ambassador of India to Mexico & High Commissioner of India to Belize
            </h1>
            
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Ambassador Pankaj Sharma, a career diplomat, belongs to the 1991 Batch of the Indian Foreign Service. He took charge as the Ambassador of India to Mexico on 9th February, 2022. Prior to his current assignment in Mexico, he was the Ambassador/Permanent Representative of India to the Conference on Disarmament in Geneva, Switzerland.
              </p>
              
              <p>
                Ambassador Sharma has over three decades of rich experience in the gamut of Indian diplomacy, covering political, security, disarmament, geo-strategic, economic & commercial affairs, and India's development partnerships with other countries.
              </p>
              
              <p>
                He holds a Ph.D. in Management/Information Technology and a Master of Technology in Management and Systems from the Indian Institute of Technology, Delhi. He was a Visiting Faculty Member at the Department of Management Information Systems at the Krannert School of Management, Purdue University, USA from 2001-2002.
              </p>
            </div>
            </div>
            
            <button className="mt-6 text-blue-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all ">
              View More <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ambassador;