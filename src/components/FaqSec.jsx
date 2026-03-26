
import { faqItems } from "../constant/data";
import Title from "./Title"
import { RiAddLine } from "@remixicon/react";
import {useState} from "react"
const FaqSec = ()=>{
    const [openId,setOpenId] = useState(faqItems[3].id ?? null);
    const handleClick = (id)=>  setOpenId(openId === id ? null : id)
    return(
        <section className="section pb-[90px] lg:mb-[160px]">
            <div className="container">
                <div className="grid gap-10 p-5 lg:grid-cols-[0.7fr_1fr] items-start bg-white rounded-lg md:p-10">
                {/* title */}
                <Title title="Frequently Asked Questions" text="Still you have any questions? Contact our Team via support@skillpath.com" link="See All FAQ’s"/>
                {/* questions wrapper */}
                <div className="border border-white-95 grid  p-6">
                    {faqItems.map(item=>(
                        // questions
                        <div className="space-y-3.5" key={item.id}>
                            {/* title */}
                            <div className="flex items-center justify-between gap-12 border-b border-b-white-95 pb-3 md:px-5">
                                <h4 className="text-lg sm:text-xl">{item.title}</h4>
                                <button
                                onClick={()=>handleClick(item.id)} className="h-10 w-10 bg-orange-75 flex items-center justify-center aspect-square rounded-lg hover:bg-orange-75/80 transition-colors">
                                    <RiAddLine className={` transform duration-300 transition-transform ${
                                        openId === item.id ?"rotate-45":"rotate-0"
                                    }`} size={30}/>
                                </button>
                            </div>
                            {/* text */}
                            <div className={` transition-all max-h-0 overflow-y-hidden ${openId === item.id ? "max-h-[200px]":""}`}>
                                <p className="px-5 pb-3">{item.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
                </div>
            </div>
        </section>
    )
}

export default FaqSec;