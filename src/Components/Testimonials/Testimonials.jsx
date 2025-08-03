import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.jpeg'
import user_4 from '../../assets/user-4.jpeg'
import user_5 from '../../assets/user-5.png'
import user_6 from '../../assets/user-6.png'
import user_7 from '../../assets/user-7.png'




const Testimonials = () => {

    const slider = useRef();
    let tx = 0;

const slideForward = () => {
    if(tx > -42){
        tx -= 15;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
}
const slideBackward = () =>{
    if(tx < -42){
        tx += 15;
    }
    slider.current.style.transform = `translateX(${tx}%)`;
}
  return (
    <div className='testimonials'>
        <img src={next_icon} alt="" className='next-btn' onClick={slideForward}/>
        <img src={back_icon} alt="" className='back-btn' onClick={slideBackward}/>
        <div className="slider">
            <ul ref={slider}>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_1} alt="" />
                            <div>
                                <h3>Kashish Gupta</h3>
                                <span>Edusity, INDIA</span>
                            </div>
                        </div>
                        <p>Choosing to pursue my degree at Edusity was one
                        of the best decision i've ever made. The supportive 
                        community, state-of-the-art facilities, and commitment
                        to academic excellence have truly exceeded my expectation.</p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_2} alt="" />
                            <div>
                                <h3>Ayush Prem</h3>
                                <span>Edusity, INDIA</span>
                            </div>
                        </div>
                        <p>Choosing to pursue my degree at Edusity was one
                        of the best decision i've ever made. The supportive 
                        community, state-of-the-art facilities, and commitment
                        to academic excellence have truly exceeded my expectation.</p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_3} alt="" />
                            <div>
                                <h3>Alok Kumar</h3>
                                <span>Edusity, INDIA</span>
                            </div>
                        </div>
                        <p>Choosing to pursue my degree at Edusity was one
                        of the best decision i've ever made. The supportive 
                        community, state-of-the-art facilities, and commitment
                        to academic excellence have truly exceeded my expectation.</p>
                    </div>
                </li>
                
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_4} alt="" />
                            <div>
                                <h3>Yash Narayan</h3>
                                <span>Edusity, INDIA</span>
                            </div>
                        </div>
                        <p>Choosing to pursue my degree at Edusity was one
                        of the best decision i've ever made. The supportive 
                        community, state-of-the-art facilities, and commitment
                        to academic excellence have truly exceeded my expectation.</p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_5} alt="" />
                            <div>
                                <h3>Savreena Kaushal</h3>
                                <span>Edusity, INDIA</span>
                            </div>
                        </div>
                        <p>Choosing to pursue my degree at Edusity was one
                        of the best decision i've ever made. The supportive 
                        community, state-of-the-art facilities, and commitment
                        to academic excellence have truly exceeded my expectation.</p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_6} alt="" />
                            <div>
                                <h3>Nishtha Katariya</h3>
                                <span>Edusity, INDIA</span>
                            </div>
                        </div>
                        <p>Choosing to pursue my degree at Edusity was one
                        of the best decision i've ever made. The supportive 
                        community, state-of-the-art facilities, and commitment
                        to academic excellence have truly exceeded my expectation.</p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_7} alt="" />
                            <div>
                                <h3>Shivansh Tiwari</h3>
                                <span>Edusity, INDIA</span>
                            </div>
                        </div>
                        <p>Choosing to pursue my degree at Edusity was one
                        of the best decision i've ever made. The supportive 
                        community, state-of-the-art facilities, and commitment
                        to academic excellence have truly exceeded my expectation.</p>
                    </div>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default Testimonials
