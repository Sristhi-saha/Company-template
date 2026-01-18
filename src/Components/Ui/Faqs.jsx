import React, { useState } from 'react';
import './card.css';

export const Faqs = () => {
    const data = [
        {
            question: "What services does your web development company provide?",
            answer: "We offer full-stack web development including front-end, back-end, UI/UX design, SEO optimization, and ongoing support."
        },
        {
            question: "How long does it take to develop a website?",
            answer: "The timeline depends on the project's scope, but typically ranges from 2 to 6 weeks for most business websites."
        },
        {
            question: "Do you offer responsive and mobile-friendly design?",
            answer: "Yes, all our websites are fully responsive and optimized for mobile, tablet, and desktop screens."
        },
        {
            question: "Can I update my website content after it is built?",
            answer: "Yes, we build sites using user-friendly CMS platforms like WordPress or provide a custom admin panel for easy content management."
        },
        {
            question: "What technologies do you use?",
            answer: "We use modern technologies such as HTML5, CSS3, JavaScript, React, Node.js, Express, MongoDB, and WordPress, depending on the project needs."
        },
        {
            question: "Do you provide hosting and domain services?",
            answer: "We assist in domain registration and recommend reliable hosting providers, but you will own and control the services directly."
        }
    ];

    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(prev => (prev === index ? null : index));
    };

    return (
        <div className="main-faqs py-5">
            <div className="container" style={{paddingBottom:"100px"}}>
                <div className="overlayy"></div>
                <h2 className="text-center mb-4 main-fq-heading">Frequently Asked Questions</h2>
                <div className="row ">
                    <div className="col-lg-12 fq d-flex justify-content-center">
                        {data.map((item, index) => (
                            <div
                                className={`faq-item mb-3 p-3 ${activeIndex === index ? 'active' : ''} `}
                                key={index}
                                onClick={() => toggleFAQ(index)}
                            >
                                <div className="ques d-flex justify-content-between align-items-center">
                                    <h5 className="mb-0">{item.question}</h5>
                                    <span className="toggle-icon">{activeIndex === index ? <i class="fa-solid fa-caret-down"></i> : <i class="fa-solid fa-caret-down"></i>}</span>
                                </div>
                                <div
                                    className={`answer-wrapper ${activeIndex === index ? 'open' : ''}`}
                                    style={{ maxHeight: activeIndex === index ? '500px' : '0px' }}
                                >
                                    <p className="answer mt-2">{item.answer}</p>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
