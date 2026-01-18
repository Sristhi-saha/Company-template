import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './slider.css';
import './Testimonials.css';
import { useNavigate } from 'react-router-dom';

const projects = [
  { id: 1, type: 'web', src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/422fa0109075941.5fcb9cdb49ea9.png', alt: 'Animated Website 1' },
  { id: 15, type: 'app', src: 'https://cdn.dribbble.com/users/24612/screenshots/14326360/media/fe4fd7db1e1de4a978f3034fa64c0f37.png?resize=800x600&vertical=center', alt: 'App Application 2' },
  { id: 6, type: 'web', src: 'https://mir-s3-cdn-cf.behance.net/projects/404/303e2a186247499.Y3JvcCwxMzgwLDEwODAsMzAsMA.jpg', alt: 'Animated Website 2' },
  { id: 3, type: 'Digital', src: 'https://th.bing.com/th/id/OIP.VefxPfE6jRxCdC0MgIBqrgHaEr?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3', alt: 'Static Website 1' },
  { id: 11, type: 'Digital', src: 'https://as2.ftcdn.net/v2/jpg/02/11/88/81/1000_F_211888174_JcyclVsjGjRjkAXjAm7iq2rNTuQovvi5.jpg', alt: 'Static Website 1' },
  { id: 10, type: 'web', src: 'https://img.freepik.com/premium-psd/crypto-investment-website_1045521-53.jpg', alt: 'Static Website 1' },
  { id: 12, type: 'Digital', src: 'https://uploads-ssl.webflow.com/622217140a9cad5092ea9b25/6390577e03a3fe44ea9ca995_1.webp', alt: 'Static Website 1' },
  { id: 2, type: 'Graphics', src: 'https://tse3.mm.bing.net/th/id/OIP.CwNFE_BLnBF8W6b8S7ZYxwHaEa?w=1160&h=691&rs=1&pid=ImgDetMain&o=7&rm=3', alt: 'Static Website 1' },
  { id: 13, type: 'Graphics', src: 'https://d3ui957tjb5bqd.cloudfront.net/uploads/2020/06/11092310/Graphic-Design-Portfolio-Tips-8.jpg', alt: 'Static Website 1' },
  { id: 4, type: 'web', src: 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/286f82179851083.6500c09912526.png', alt: 'Static Website 2' },
  { id: 5, type: 'app', src: 'https://lvivity.com/wp-content/uploads/2020/02/trip-panner-app.jpg', alt: 'App Application 1' },
  { id: 7, type: 'web', src: 'https://mir-s3-cdn-cf.behance.net/project_modules/1400/e5d073137962557.6214aade57ff4.jpg', alt: 'Animated Website 3' },
  { id: 8, type: 'app', src: 'https://mir-s3-cdn-cf.behance.net/project_modules/disp/938f37137993223.621513c82fe40.png', alt: 'App Application 3' },
  { id: 9, type: 'web', src: 'https://cdn.dribbble.com/userupload/9379038/file/original-5e9c49f0301218c016544a3b96875269.png?resize=400x0', alt: 'Static Website 3' },
];

export const ProjectGallery = () => {
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const handleFilterChange = (type) => {
    setFilter(type);
    setShowAll(false);
  };

  const getFilteredProjects = () => {
    if (filter === 'all') {
      return showAll ? projects : projects.slice(0, 6);
    } else {
      return projects.filter(project => project.type === filter);
    }
  };

  const getFilterBackgroundClass = () => {
    switch (filter) {
      case 'animated':
        return 'bg-animated';
      case 'web':
        return 'bg-static';
      case 'app':
        return 'bg-app';
      default:
        return 'bg-all';
    }
  };

  const goingBack = () => {
    navigate("/project");
  };

  return (
    <div className="gallery-wrapper py-5">
      <motion.p
        className="text-center testimonial-heading proo py-4"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Our Projects
      </motion.p>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => handleFilterChange('all')}>All</button>
        <button className={filter === 'web' ? 'active' : ''} onClick={() => handleFilterChange('web')}>Web Application</button>
        <button className={filter === 'Graphics' ? 'active' : ''} onClick={() => handleFilterChange('Graphics')}>Graphics Design</button>
        <button className={filter === 'app' ? 'active' : ''} onClick={() => handleFilterChange('app')}>App Applications</button>
        <button className={filter === 'Digital' ? 'active' : ''} onClick={() => handleFilterChange('Digital')}>Digital Marketing</button>
      </div>

      {/* Image Gallery */}
      <div className={`image-gallery-wrapper py-2 ${getFilterBackgroundClass()}`} >
        <div className="image-gallery">
          {getFilteredProjects().map((project, index) => (
            <motion.div
              key={project.id}
              className="gallery-item"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: false, amount: 0.2 }} // 🔁 Re-trigger every scroll into view
            >
              <img src={project.src} alt={project.alt} />
             
            </motion.div>
          ))}
        </div>

        {/* Show More Button */}
        {filter === 'all' && !showAll && (
          <div className="text-center mt-4">
            <button className="show-more-btn" onClick={goingBack}>Show More</button>
          </div>
        )}
      </div>
    </div>
  );
};
