import Title from "./Title";
import { testimonialsItems } from "../constant/data";
import {RiArrowRightLine,RiArrowLeftLine} from "react-icons/ri"
import {Swiper,SwiperSlide} from "swiper/react"
import 'swiper/swiper-bundle.css'; 
import { Navigation,Autoplay } from "swiper/modules";
const Testimonials = ()=>{
    return (
        <section className="section">
            <div className="container">
                {/* title */}
                <Title text="Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat senectus in." link="View all" title="Our Testimonials"/>
                {/* card wrapper  */}
                <Swiper
                modules={[Navigation,Autoplay]}
                spaceBetween={30}
                breakpoints={{
                    640:{
                        slidesPerView:1
                    },
                    768:{
                        slidesPerView:1.5
                    },
                    1280:{
                        slidesPerView:2.5
                    }
                }}
                loop={true}
                navigation={{
                    prevEl:".prev-btn",
                    nextEl:".next-btn"
                }}
                autoplay={{
                    delay:3000,
                    pauseOnMouseEnter:true,
                    disableOnInteraction:false
                }}

                 className="mt-14 lg:mt-16">
                    {testimonialsItems.map((item)=>(
                        <SwiperSlide  key={item.id} className="bg-white border border-white-95 p-8 lg:p-10 rounded-[10px] space-y-3 ">
                            <p>{item.text}</p>
                            <div className="flex items-center justify-between flex-wrap pt-4 border-t border-t-orange-90 gap-4 ">
                               <div className="flex items-center gap-3">
                             
                                  <div>
                                <img src={item.img} alt={item.author} width={50} height={50} />
                                 </div>
                                 
                                 <p className="font-medium">{item.author}</p>
                               </div>
                            <button className="secondary-btn">
                                Read Full Story
                            </button>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
                {/* navigation btns */}
                <div className="flex items-center justify-center mt-18 gap-5">
                    <button className="bg-orange-70 flex items-center justify-center w-12 h-12 rounded-xl hover:bg-orange-75 transition-colors active:bg-orange-75/80 prev-btn">
                        <RiArrowLeftLine/>
                    </button>
                    <button className="bg-orange-70 flex items-center justify-center w-12 h-12 rounded-xl hover:bg-orange-75 transition-colors active:bg-orange-75/80 next-btn">
                        <RiArrowRightLine/>
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Testimonials;