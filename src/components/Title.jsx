

import { div } from "motion/react-client";
import React from "react";

const Title = ({title,text,link})=>{
    return (
        <div>
            <div className="flex items-center justify-between flex-wrap gap-4">
                 <h2>{title}</h2>
                 <p className="max-w-[640px] mt-4 mb-6">{text}</p>
            </div>
            <button className="secondary-btn">{link}</button>
        </div>
    )
}

export default Title;