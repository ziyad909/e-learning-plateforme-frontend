import React from  "react"
import { contactInfo, footerLists, socialIcons } from "../constant/data";
import { div } from "motion/react-client";


const Footer = ()=>{
    return(
        <footer className="pt-12 pb-8 bg-white">
            <div className="container">
               {/* footer top */}
               <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_0.7fr_0.7fr_0.7fr]">
                {/* footer brand */}
                <div className="">
                    {/* footer logo */}
                    <div className="">
                        <img src="/images/logo.png" alt="footer logo" width={150} height={50} />
                    </div>
                    {/* links */}
                    <div className="mt-8 space-y-4">
                        {contactInfo.map((item)=>(
                            <a className="flex items-center gap-1.5 hover:text-orange-50 hover:underline transition-colors"href="#" key={item.id}>
                                {<item.icon/>}
                                {item.label}
                                </a>
                        ))}
                    </div>
                </div>
                {/* footer list  */}
                {footerLists.map(item=>(
                    <div className="space-y-3" key={item.id}>
                        <p className="text-lg font-semibold">{item.title}</p>
                        <ul className="space-y-2.5">
                            {item.links.map((link,index)=>(
                                <li className="hover:text-orange-50 transition-colors" key={index}>
                                    <a href="#">
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>

                    </div>
                ))}
                {/* social profile */}
                <div>
                    <p className="text-lg font-semibold">Social profiles</p>
                    <div className="flex  gap-3 mt-8 ">
                        {socialIcons.map(icon=>(
                            <button className="secondary-btn p-3.5 bg-white-97 hover:bg-white-99 hover-hadow-md transition-all ">
                                <a href="#">{<icon.icon/>}</a>
                            </button>
                        ))}
                    </div>
                </div>
               </div>
               {/* footer bottom */}
               <p className="mt-16 text-center lg:mt-20">
                    &copy; {new Date().getFullYear()} Skillpath. All rights reserved.
               </p>
            </div>
        </footer>
    )

}


export default Footer;