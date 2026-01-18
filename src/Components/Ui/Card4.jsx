export const Card4 = ()=>{
    const featureTexts = [
  "24×7 Service Provider",
  "Trusted by 100+ Clients",
  "Fast & Secure Delivery",
  "Top Rated Support Team",
//   "100% Satisfaction Guarantee",
//   "Expert Developers",
//   "Seamless User Experience",
//   "Affordable Pricing Plans",
//   "Real-time Project Tracking",
//   "Dedicated Project Manager"
];

    return(
        <>
        <div className="main-card4" style={{zIndex:1500000}}>
            <div className="container">
                <div className="row row-of-card-4">
                    <div className="up">
                        <div className="card-in-4">
                            {featureTexts.map((data)=>{
                                return(
                                    <div className="card-4-content col-lg-3 col-md-12 ">
                                        {data}
                                        <div className="lg"></div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}