import './slider.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faMapMarkerAlt, faClock } from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export const ContactCard = ()=>{
    const contactInfo = [
  {
    title: "Phone",
    value: "+91 8116294457",
    icon: faPhone
  },
  {
    title: "Email",
    value: "info.orbitalwebworks@gmail.com",
    icon: faEnvelope
  },
  {
    title: "Location",
    value: "Citi Digital, 19J,Selimpur,Kolkata,West Bengal 700031",
    icon: faMapMarkerAlt
  },
  {
    title: "Working Hours",
    value: "Mon - Sat: 10:00 AM to 6:00 PM",
    icon: faClock
  }
];

    return(
        <>
        <div className="main-contact-card" style={{marginTop:"-44px"}}>
            <div className="container">
                <div className="row">
                    {contactInfo.map((data,idex)=>{
                      return(
                        <div className="col-lg-3 col-md-6">
                            <div className="contact-iner-card py-1 px-1">
                                <FontAwesomeIcon icon={data.icon} size="1x" className=" contact-image" />
                                 <h4 style={{display:"inline-block"}}>{data.title}</h4>
                                <p style={{letterSpacing:"1px"}}>{data.value}</p>
                            </div>
                        </div>
                      )
                    })}
                </div>
            </div>
        </div>
        </>
    )
}