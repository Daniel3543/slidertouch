import React from 'react';
import i1 from './image/1.jpg';
import i2 from './image/2.jpg';
import i3 from './image/3.jpg';
import i4 from './image/4.jpg';
import i5 from './image/5.jpg';
import i6 from './image/6.jpg';
import i7 from './image/7.jpg';
import i8 from './image/8.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar } from 'swiper/modules';
import Zoom from "react-medium-image-zoom";

import "swiper/css";
import "swiper/css/scrollbar";
import "swiper/css/navigation";

export default function Swiper_new() {
    const arr = [i1, i2, i3, i4, i5, i6, i7, i8];
    
  return (
    <div className="container b">
        <div className="slider">
            <Swiper 
                    modules={[Scrollbar]}
                    spaceBetween={30}
                    slidesPerView={1.5}
                    centeredSlides={true}
                    loop={true}
                    breakpoints={{
                        768  : { slidesPerView : 4 },
                        1700 : { slidesPerView : 2 },
                    }}
            
            >
                {
                    arr.map((elem, index) => {
                        return (
                            <SwiperSlide key={index}>
                                <div className="block">
                                    <Zoom>
                                        <img src={elem} alt="" />
                                    </Zoom>
                                </div>
                            </SwiperSlide>
                        )
                    })
                }
            </Swiper>
        </div>
    </div>
  )
}
