import { motion } from "framer-motion";
import { Link, useLocation } from 'react-router-dom';

export const Footer = () => {
  return (
    <motion.footer
      className="footer-wrapper text-white"
      // initial={{ opacity: 0, x: 50 }}
      // whileInView={{ opacity: 1, x: 0 }}
      // transition={{ duration: 0.8 }}
      // viewport={{ once: true, amount: 0.2 }}
      style={{ backgroundColor: "#050543", paddingTop: "40px" }}
    >
      <div className="container">
        <div className="row">
          {/* Logo & Intro */}
          <div className="col-lg-3 col-sm-6">
            <div className="single-box px-2">
              <div className="" style={{marginTop:"-34px"}}>
  <div className="details-company col-lg-12 text-center pt-4" style={{ display:"flex" ,justifyContent:"center",alignItems:"center"}}>
      <div className="log d-flex"style={{display:"inline-block"}}><img src="/orbital-webworks.png" className="my-2" alt="" height={60}/><h6 className="lo py-4 px-2" style={{}}>Your Work And Our Priority</h6></div>
  </div>
</div>
              {/* <div className="footer-img">
                <img src="/logo.jpg" alt="Logo" height={70} />
                <h2 className="py-3 px-2 text-white">Web Related Work</h2>
              </div> */}
              {/* <p className="px-3 py-1">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus molestias beatae eos velit laudantium aliquam?
              </p> */}
              <div className="socials d-flex gap-3 fs-4 px-3 ">
                <a href="#"><i className="fa-brands fa-facebook text-white"></i></a>
                <a href="#"><i className="fa-brands fa-whatsapp text-white"></i></a>
                <a href="#"><i className="fa-brands fa-instagram text-white"></i></a>
                <a href="#"><i className="fa-brands fa-linkedin text-white"></i></a>
                <a href="#"><i className="fa-brands fa-twitter text-white"></i></a>
              </div>
            </div>
          </div>


          <div className="col-lg-3 col-sm-6">
            <div className="single-box px-3 py-3">
              <h2 className="text-white">Quick Links</h2>
             <ul className="list-unstyled">
                <li> <Link to="/">Home</Link></li>
                <li><Link to="//about">About Us</Link></li>
                <li><Link to="/services">Service</Link></li>
                <li><Link to="/project">Project</Link></li>
                <li><Link to="/contact-us">Contact Us</Link></li>
              </ul>
            </div>
          </div>


          {/* Services List */}
          <div className="col-lg-3 col-sm-6">
            <div className="single-box py-3 px-3">
              <h2 className="text-white">Our Services</h2>
              <ul className="list-unstyled">
                <li><a href="#" className="text-white text-decoration-none">Logo & Branding</a></li>
                <li><a href="#" className="text-white text-decoration-none">User Interface & Design</a></li>
                <li><a href="#" className="text-white text-decoration-none">Web Development</a></li>
                <li><a href="#" className="text-white text-decoration-none">Animated Website</a></li>
                <li><a href="#" className="text-white text-decoration-none">Mobile App Development</a></li>
              </ul>
            </div>
          </div>


          {/* Contact Info */}
          <div className="col-lg-3 col-sm-6">
            <div className="single-box py-3 px-3">
              <h2 className="text-white">Contact Us</h2>
              <ul className="list-unstyled">
                <li className="py-1"><i className="fa-solid fa-location-dot"></i><span className="px-2">Citi Digital, 19J, Selimpur,Kolkata,West Bengal 700031</span></li>
                <li className="py-1"><i className="fa-solid fa-phone"></i><span className="px-2">+91 8116294457</span></li>
                <li className="py-1"><i className="fa-solid fa-envelope" style={{paddingLeft:"4px"}}></i><span className="px-">info.orbitalwebworks@gmail.com</span></li>
              </ul>
              <div className="input-group mt-3">
                <input type="text" className="form-control" placeholder="Enter your email" /> <span className="input-group-text">Submit</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center py-2" style={{borderTop: "1px solid rgba(255,255,255,0.1)"}}>
        <p className="mb-0 text-white">
          &copy; 2025 <a href="#" className="text-info text-decoration-none">@Orbital-WebWorks</a>
        </p>
      </div>
    </motion.footer>
  );
};
