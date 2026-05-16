import React, { useState } from 'react';
import { FaAnglesLeft, FaAnglesRight } from "react-icons/fa6";
import img_1 from './image/1.jpg';
import img_2 from './image/2.jpg';
import img_3 from './image/3.jpg';
import img_4 from './image/4.jpg';
import img_5 from './image/5.jpg';
import img_6 from './image/6.jpg';
import img_7 from './image/7.jpg';
import img_8 from './image/8.jpg';
import img_9 from './image/9.jpg';

export default function Silder() {
    const obj = [img_1, img_2, img_3, img_4, img_5, img_6, img_7, img_8, img_9];
    const [x, set_x] = useState(0);
    
    const for_right = () => x < obj.length - 1 ? set_x(x + 1)          : set_x(0);
    const for_left  = () => x === 0            ? set_x(obj.length - 1) : set_x(x - 1);
    
  return (
    <div className="container">
        <button onClick={for_left}><FaAnglesLeft /></button>
        
        <div className="box" style={{ background : `url(${obj[x]})` }}></div>
        
        <button onClick={for_right}><FaAnglesRight /></button>
    </div>
  )
}
// Այս Տեսակում Նկարնները Գտնվում են box_ում,
// box_ի Չափը որքան կուզենք Այնքան Կփոփոխենք;