import React from "react";
import Title from "./Title";
import { benefitItems } from "../constant/data";
import { RiArrowRightUpLine } from "react-icons/ri";

const Benefits = () => {
  return (
    <section className="section">
      <div className="container">
        
        {/* title */}
        <Title
          title="Benefits"
          text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in. "
          link="View all"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 mt-12 lg:mt-16">
          {benefitItems.map((item, index) => (
            <div key={index}>
              
              <div className="flex flex-col bg-white p-10 rounded-xl ">
                
              {/* icon */}
              <div className="bg-orange-75 w-[55%] h-24 flex items-center justify-center rounded-xl mx-auto">
                <img
                  src={item.icon}
                  alt={item.title}
                  width={64}
                  height={64}
                />
              </div>
              {/* Content */}
              <div className="text-center space-y-3.5 mt-4 mb-4">
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>

              {/* button */}
              <button className="mt-auto ml-auto border border-white-95 w-14 h-14 flex items-center justify-center rounded-md  transition-colors text-orange-50 hover:bg-orange-50 hover:text-white-95 ">
                <RiArrowRightUpLine size={26} />
              </button>

            </div>
              </div>

            
              
          ))}
        </div>

      </div>
    </section>
  );
};

export default Benefits; 