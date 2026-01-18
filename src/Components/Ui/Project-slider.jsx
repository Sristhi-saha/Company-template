import { View } from "./View";
import { Navigate, useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css"; 
import { motion } from 'framer-motion';
import "slick-carousel/slick/slick-theme.css";
import "./slider.css"; // Custom styles
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

const projects = [
  {
    title: "E-Commerce App",
    description: "A responsive fashion e-commerce store with payment integration and user authentication.",
    image: "https://cdn.dribbble.com/users/1811807/screenshots/15097895/1_4x.png",
    link: "#",
    type: "Web Application",
    technology: ["React", "Redux", "Node.js", "Express", "MongoDB", "Stripe API", "Bootstrap"],
    role: "Full Stack Developer",
    duration: "3 months",
    platform: "Web",
    features: [
      "JWT Authentication",
      "Product filtering & search",
      "Shopping cart & Stripe payment",
      "Order history",
      "Admin dashboard"
    ]
  },
  {
    title: "Food Delivery App",
    description: "Cross-platform food ordering app with real-time tracking and in-app chat.",
    image: "https://www.dswebsitedesign.com/images/carmelaslakeway1400.png",
    link: "#",
    type: "Mobile App",
    technology: ["Flutter", "Firebase", "Google Maps API", "Node.js"],
    role: "App Developer",
    duration: "2.5 months",
    platform: "iOS & Android",
    features: [
      "Firebase Auth & Firestore",
      "Google Maps-based tracking",
      "Chat with delivery person",
      "Menu browsing & cart",
      "Push notifications"
    ]
  },
  {
    title: "Portfolio Website",
    description: "Animated developer portfolio with dark mode and contact form.",
    image: "https://tse1.mm.bing.net/th/id/OIP.YqErCogiK7oA38RgL1ADcAHaFj?w=680&h=510&rs=1&pid=ImgDetMain&o=7&rm=3",
    link: "#",
    type: "Portfolio",
    technology: ["React", "Framer Motion", "Tailwind CSS", "EmailJS"],
    role: "Frontend Developer",
    duration: "2 weeks",
    platform: "Web",
    features: [
      "Dark/light mode",
      "Scroll animations",
      "Contact via EmailJS",
      "Project filtering",
      "Responsive layout"
    ]
  },
  {
    title: "Admin Dashboard",
    description: "Data-rich dashboard with chart visualization and user access control.",
    image: "https://cdn.dribbble.com/userupload/14089416/file/original-da64ec22db717363f3c14db955d11059.png?crop=0x0-5118x3838&resize=1600x1200",
    link: "#",
    type: "Web App",
    technology: ["React", "Chart.js", "Material UI", "Firebase Auth", "Firestore"],
    role: "Frontend Developer",
    duration: "1 month",
    platform: "Web",
    features: [
      "Charts & analytics",
      "Firebase authentication",
      "User management",
      "Material UI theme",
      "Real-time Firestore sync"
    ]
  },
  {
    title: "Travel Booking Website",
    description: "Book hotels, flights, and activities with real-time availability.",
    image: "https://s3-alpha.figma.com/hub/file/5400914059/resized/800x480/af11c231-a4e5-49b5-a456-67a304495abd-cover.png",
    link: "#",
    type: "Full Stack Web App",
    technology: ["Next.js", "Tailwind CSS", "MongoDB", "Node.js", "Razorpay"],
    role: "Full Stack Developer",
    duration: "1.5 months",
    platform: "Web",
    features: [
      "Search & filter destinations",
      "Hotel/flight booking",
      "Secure payment",
      "Trip management",
      "Responsive UI"
    ]
  },
  {
    title: "Online Learning App",
    description: "Interactive platform for video courses with quizzes and certificates.",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400/74fa27162267825.63d2b35f47087.png",
    link: "#",
    type: "Mobile + Web App",
    technology: ["React Native", "Firebase", "React", "Node.js"],
    role: "Full Stack Developer",
    duration: "2 months",
    platform: "iOS, Android, Web",
    features: [
      "Course progress tracking",
      "Video streaming",
      "MCQ quizzes",
      "Certificate generator",
      "Instructor dashboard"
    ]
  },
  {
    title: "Fitness Tracker App",
    description: "Track workouts, calories, and create personalized fitness routines.",
    image: "https://cdn.dribbble.com/users/1192538/screenshots/17688082/media/8718e3dab6f007ff40158cfa2e65fcb1.jpg?compress=1&resize=768x576&vertical=center",
    link: "#",
    type: "Mobile App",
    technology: ["React Native", "SQLite", "Redux Toolkit"],
    role: "App Developer",
    duration: "1.5 months",
    platform: "Android & iOS",
    features: [
      "Daily step counter",
      "Water & calorie tracker",
      "Workout plans",
      "Offline storage",
      "Weekly progress reports"
    ]
  },
  {
    title: "Finance Manager",
    description: "Personal finance tool to manage income, expenses, and savings goals.",
    image: "https://cdn.dribbble.com/userupload/4382541/file/original-423d781d748f6f658adb5db64c8cfb1c.png?resize=1600x1200",
    link: "#",
    type: "Web Application",
    technology: ["Vue.js", "Firebase", "Chart.js"],
    role: "Frontend Developer",
    duration: "3 weeks",
    platform: "Web",
    features: [
      "Add daily expenses/income",
      "Pie charts for spending",
      "Monthly budget tracker",
      "Firebase cloud storage",
      "Progress reports"
    ]
  }
];

// const navigate = useNavigate()


export const ProjectSlider = () => {
  
  const navigate = useNavigate()

  function viewDetails(data){
  navigate(`/View/${data.title}`,{state:data})
}
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 992, // tablets
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 576, // phones
        settings: { slidesToShow: 1 }
      }
    ]
  };

  return (
    <>
    <div className="testimonial-main " >
            <div className="container" style={{}}>
                <motion.p className="text-center testimonial-heading py-4"   initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay:0.3 }}
              viewport={{ once: false, amount: 0.5 }}>Our some Projects</motion.p>
                <motion.h1 className="text-center testimonial-sub mb-5 "   initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6,delay:0.3 }}
              viewport={{ once: false, amount: 0.5 }}>Showcasing the Projects That Turned Ideas Into Impact.</motion.h1>
                <Swiper
                    spaceBetween={30}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3000, disableOnInteraction: false }}
                    loop={true}
                    breakpoints={{
                        0: { slidesPerView: 1 },         // Mobile
                        768: { slidesPerView: 2 },       // Tablet
                        1024: { slidesPerView: 3 },      // Desktop
                    }}
                    modules={[Pagination, Autoplay]}
                    className="testimonial-swiper"
                >
                    {projects.map((data, idx) => (
                        <SwiperSlide key={idx}>
                          <div className="card-outer-pro">
                            <div className="card-slide text-center p-4 shadow-md">
                                <img
                                    src={data.image}
                                    className="card-img-top  mx-auto"
                                    style={{ width: "100%", height: "180px", objectFit: "cover" }}
                                    alt={data.title}
                                />
                                <div className="card-body">
                                    <h5 className="card-title mt-3">{data.title}</h5>
                                    <p className="card-text">{data.description}</p>
                                    <button className="view-details"  onClick={()=>{viewDetails(data)}}>View Details</button>
                                </div>
                            </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    </>
  );
};
