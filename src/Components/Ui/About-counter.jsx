import "./slider.css"
export const AboutCount = ()=>{
   let data = [
        {
            icon:<i class="fa-solid fa-pen-to-square"></i>,
            heading:"Pixel Perfect Design",
            des:"Precision-crafted designs with perfect alignment."
        },
        {
            icon:<i class="fa-solid fa-code"></i>,
            heading:"Clean Code",
            des:"Readable, maintainable, and efficient code."
        },
        {
            icon:<i class="fa-solid fa-mobile-alt"></i>,
            heading:"Responsive Design",
            des:"Seamless experience on every device."
        },
        {
            icon:<i class="fa-solid fa-rocket"></i>,
            heading:"Fast Performance",
            des:"Optimized for speed and smooth interaction."
        }
    ]
    return(
        <>
        <div className="main-about-count py-3">
            <div className="container">
                <div className="row">
                        {data.map((item, index) => (
                            <div className="col-lg-3" key={index}>
                                <div className="icon-count d-flex">
                                   <div className="img-ic"> {item.icon}</div>
                                    <h3 style={{fontWeight:800,color:"#07074b",fontSize:"22px"}}>{item.heading}</h3>
                                </div>
                                <p>{item.des}</p>
                            </div>
                        ))}
                </div>
            </div>
        </div>
        </>
    )
}