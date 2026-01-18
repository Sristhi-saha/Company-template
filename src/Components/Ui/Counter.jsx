// MultiCounterComponent.jsx
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
    { label: 'Projects Completed', value: 120 },
    { label: 'Satisfied Clients', value: 80 },
    { label: 'Years Experience', value: 5 }
];

const Counter = () => {
    const countersRef = useRef([]);

    useEffect(() => {
        countersRef.current.forEach((el, i) => {
            const obj = { val: 0 };
            gsap.to(obj, {
                val: stats[i].value,
                duration: 2,
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                    once: true
                },
                onUpdate: () => {
                    el.innerText = Math.floor(obj.val);
                },
            });
        });
    }, []);

    return (
        <div className='counterMain ' style={{marginTop:"-20px"}}>
            <div className='container'>
                <div className="row py-3">
                    <div className="col-12">
                        {stats.map((item, index) => (
                            <div key={index} style={{ textAlign: 'center' }}>
                                <div
                                    ref={(el) => (countersRef.current[index] = el)}
                                    style={{ fontSize: '38px', fontWeight: 'bold', color: '#1e90ff', display:'inline-block'}}
                                >
                                    0 
                                </div>
                                <span style={{color:'#1e90ff'}}>+</span>
                                <div style={{ marginTop: '', fontSize: '28px', color: '#fff' }} className='text-3xl py-'>
                                    {item.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Counter;