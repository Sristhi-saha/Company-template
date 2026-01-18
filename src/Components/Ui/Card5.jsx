import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { motion } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './card.css';
import { Technology } from './Techonology';

export const Card5 = () => {
  const navigate = useNavigate();

  const handleToggle = (item) => {
    navigate(`/view`, { state: item });
  };

  const projectData = [
    {
      title: "Web Application",
      gif: "https://lottie.host/f5801173-51af-4874-b6b0-ef5dab698890/DKsv1Cfnf3.lottie",
      items: [
        { title: "Portfolio Sites", image: "https://miro.medium.com/v2/resize:fit:1400/0*knRpzycX3oVegWoU.png", Technology: ["React", "Node.js", "MongoDB"], welearnFromit: "We learned about building responsive layouts and integrating APIs.", features: ["Responsive Design", "API Integration", "User Authentication"],Challanges: "Handling state management and ensuring cross-browser compatibility." },
        { title: "E-commerce Platforms", image: "https://cdn.dribbble.com/userupload/3811861/file/original-4c0f8d999e33d5c13d79a1b236b8fc68.png?resize=1600x1200", Technology: ["React", "Redux", "Firebase"], welearnFromit: "We learned about state management and real-time data handling.", features: ["Product Listings", "Shopping Cart", "Payment Integration"], Challanges: "Implementing secure payment gateways and managing user sessions." },
        { title: "Admin Dashboards", image: "https://colorlib.com/wp/wp-content/uploads/sites/2/adminty-free-admin-dashboard-template.jpg", Technology: ["Vue.js", "Vuetify"], welearnFromit: "We learned about creating interactive user interfaces and data visualization.", features: ["Data Visualization", "User Management", "Role-Based Access Control"], Challanges: "Ensuring performance optimization for large datasets and implementing complex UI components." },
        { title: "Landing Pages", image: "https://www.searchenginejournal.com/wp-content/uploads/2023/08/best-landing-page-examples-64e6080f990bb-sej.png", Technology: ["HTML", "CSS", "JavaScript"], welearnFromit: "We learned about conversion optimization and user engagement.", features: ["Call-to-Action", "Lead Capture Forms", "SEO Optimization"], Challanges: "Balancing aesthetics with functionality and ensuring fast loading times." },
        { title: "CMS", image: "https://www.hostinger.ph/tutorials/wp-content/uploads/sites/2/2018/08/joomla.png", Technology: ["WordPress", "Drupal"], welearnFromit: "We learned about content management systems and plugin development.", features: ["Content Creation", "User Roles", "Plugin Integration"], Challanges: "Managing content workflows and ensuring security against vulnerabilities." },
        { title: "Job Portals", image: "https://i.ytimg.com/vi/8VeB6ftB5lQ/maxresdefault.jpg", Technology: ["Django", "PostgreSQL"], welearnFromit: "We learned about user authentication and job listing management.", features: ["Job Listings", "Resume Upload", "Employer Dashboard"], Challanges: "Implementing secure user authentication and managing job listings effectively." },
        { title: "Learning Management Systems", image: "https://tse4.mm.bing.net/th/id/OIP.y_NIBnp57wIo1uD2jdk6vAHaFj?w=1600&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Moodle", "PHP"], welearnFromit: "We learned about course management and user engagement.", features: ["Course Creation", "Quizzes", "Student Progress Tracking"], Challanges: "Ensuring a smooth user experience and managing course content effectively." },
        { title: "Real Estate Listings", image: "https://colorwhistle.com/wp-content/uploads/2018/02/2-a.jpg", Technology: ["React", "Node.js"], welearnFromit: "We learned about property management and user search functionality.", features: ["Property Listings", "Search Filters", "User Reviews"], Challanges: "Implementing advanced search features and managing property data efficiently." },
        { title: "Customer Relationship Management (CRM)", image: "https://i.pinimg.com/originals/fe/5a/42/fe5a423f749686fdb05a776a4381a01d.png", Technology: ["Salesforce", "Angular"], welearnFromit: "We learned about managing customer interactions and data analysis.", features: ["Contact Management", "Sales Tracking", "Email Integration"], Challanges: "Integrating with third-party services and ensuring data security." },

      ]
    },
    {
      title: "App Application",
      gif: "https://lottie.host/2f81272c-9f3d-4607-9570-12f27789373a/4Gj7xCdAkG.lottie",
      items: [
        { title: "iOS & Android Apps", image: "https://hashstudioz.com/blog/wp-content/uploads/2020/12/key-differences-between-android-and-ios.png", Technology: ["React Native", "Flutter"], welearnFromit: "We learned about cross-platform development and mobile UI design.", features: ["Cross-Platform Compatibility", "Native Performance", "Hot Reloading"], Challanges: "Ensuring consistent performance across devices and managing platform-specific features." },
        { title: "Hybrid Apps", image: "https://tse4.mm.bing.net/th/id/OIP.4ABKNEFT7qlntr5i_7vHVgHaDp?rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Ionic", "Cordova"], welearnFromit: "We learned about building apps using web technologies.", features: ["Web Technologies", "Device Access", "Single Codebase"], Challanges: "Ensuring smooth performance across different devices and screen sizes." },
        { title: "UI/UX Prototypes", image: "https://uploads-ssl.webflow.com/5ea7dc1378566453988ef616/5eeb2a68c701858da452e4a0_2016-04-02-adobe-xd-from-a-digital-ui-ux-designer-perspective-8.png", Technology: ["Adobe XD", "Figma"], welearnFromit: "We learned about designing user interfaces and creating interactive prototypes.", features: ["Interactive Prototypes", "Design Collaboration", "User Testing"], Challanges: "Ensuring usability and gathering user feedback effectively." },
        { title: "PWA", image: "https://tse3.mm.bing.net/th/id/OIP.67Okfr6FRsnQPgnDPRlE5gHaD4?rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Angular", "Vue.js"], welearnFromit: "We learned about building Progressive Web Apps with offline capabilities.", features: ["Offline Access", "Push Notifications", "App-like Experience"] , Challanges: "Ensuring offline functionality and managing service workers." },
        { title: "Food Delivery Apps", image: "https://i.etsystatic.com/39490945/r/il/1ad02d/4482339307/il_fullxfull.4482339307_brq6.jpg", Technology: ["Flutter", "Firebase"], welearnFromit: "We learned about real-time data synchronization and location services.", features: ["Real-time Tracking", "Order Management", "User Reviews"], Challanges: "Implementing real-time updates and managing user interactions." },
        { title: "E-commerce Mobile Apps", image: "https://tse3.mm.bing.net/th/id/OIP.-a8fUJO3ezxR1xy2x30GXAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["React Native", "Redux"], welearnFromit: "We learned about mobile shopping experiences and payment gateways.", features: ["Product Browsing", "Shopping Cart", "Payment Integration"] , Challanges: "Ensuring secure transactions and managing user sessions." },
        { title: "Booking & Scheduling Apps", image: "https://tse4.mm.bing.net/th/id/OIP._JQNVkv3fi70gdsNLirIiQHaFj?w=1600&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Ionic", "Angular"], welearnFromit: "We learned about managing appointments and user notifications.", features: ["Appointment Booking", "User Notifications", "Calendar Integration"], Challanges: "Ensuring real-time updates and managing user data securely."  },
        { title: "Social Networking Apps", image: "https://tse4.mm.bing.net/th/id/OIP.8g3a-XNEKcmukzHZankeQgHaEl?w=1584&h=982&rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["React Native", "Firebase"], welearnFromit: "We learned about user interactions and real-time updates.", features: ["User Profiles", "Real-time Chat", "Post Sharing"], Challanges: "Managing user-generated content and ensuring data privacy." },
        { title: "Fitness & Health Apps", image: "https://cdn.dribbble.com/users/9295020/screenshots/19492460/media/c8a54fc5d0ba8979dde97eebd07be44f.jpg?resize=400x0", Technology: ["Flutter", "HealthKit"], welearnFromit: "We learned about tracking health metrics and user engagement.", features: ["Activity Tracking", "Health Metrics", "User Goals"], Challanges: "Ensuring data accuracy and managing user privacy." },
      ]
    },
    {
      title: "Digital Marketing",
      gif: "https://lottie.host/7f04a2ee-fdd3-404e-b838-c36ffcc40566/GIxjOkzig1.lottie",
      items: [
        { title: "SEO", image: "https://th.bing.com/th/id/OIP.VefxPfE6jRxCdC0MgIBqrgHaEr?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Google Analytics", "SEMrush"], welearnFromit: "We learned about optimizing websites for search engines and tracking performance.", features: ["Keyword Research", "On-page SEO", "Analytics Tracking"], Challanges: "Staying updated with search engine algorithms and managing backlinks." },
        { title: "Email Campaigns", image: "https://tse4.mm.bing.net/th/id/OIP.N74Nrt6mRCR_MBeBXHFAyQHaFI?rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Mailchimp", "SendGrid"], welearnFromit: "We learned about creating and managing email marketing campaigns.", features: ["Email Templates", "Subscriber Management", "Campaign Analytics"], Challanges: "Ensuring high deliverability rates and managing subscriber lists." },
        { title: "Google Ads", image: "https://tse1.mm.bing.net/th/id/OIP.QNTYco4bMMfLDIZzB-fi9wHaEK?w=750&h=422&rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Google Ads", "AdWords"], welearnFromit: "We learned about creating and managing online advertising campaigns.", features: ["Ad Creation", "Targeting Options", "Performance Tracking"] },
        { title: "Content Marketing", image: "https://tse3.mm.bing.net/th/id/OIP.lTRuA4RnQ_83OAAh9vJGIgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["WordPress", "HubSpot"], welearnFromit: "We learned about creating and distributing valuable content to attract and engage audiences.", features: ["Blog Management", "Content Distribution", "Audience Engagement"] , Challanges: "Creating high-quality content consistently and measuring its impact." },
        { title: "Influencer Marketing", image: "https://tse2.mm.bing.net/th/id/OIP.S2l5Eu5zfS3op9VE0fiRwAHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",Technology:["wordpress","HubSpot"] ,welearnFromit: "We learned about collaborating with influencers to promote products or services.", features: ["Influencer Outreach", "Campaign Management", "Performance Metrics"], Challanges: "Identifying the right influencers and measuring campaign effectiveness." },
        { title: "Social Media Management", image: "https://www.softwaretestinghelp.com/wp-content/qa/uploads/2020/05/Social-Media-Management-Tools.png", Technology: ["Hootsuite", "Buffer"], welearnFromit: "We learned about managing social media accounts and scheduling posts.", features: ["Post Scheduling", "Analytics Reporting", "Engagement Tracking"] , Challanges: "Managing multiple accounts and ensuring consistent branding." },
        { title: "Affiliate Marketing", image: "https://tse3.mm.bing.net/th/id/OIP.jhdtMyklOCYxK3EsJMI03gHaED?rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["ShareASale", "Amazon Associates "], welearnFromit: " We learned about promoting products through affiliate links and earning commissions.", features: ["Affiliate Link Management", "Performance Tracking", "Commission Reporting"] , Challanges: "Finding reliable affiliates and managing commission payouts." },
        { title: "Video Marketing", image: "data:image/webp;base64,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", Technology: ["Adobe Premiere", "After Effects"], welearnFromit: "We learned about creating engaging video content for marketing and brand awareness.", features: ["Video Editing", "Animation", "Content Creation"] , Challanges: "Ensuring high-quality production and managing video formats for different platforms." },
        { title: "Analytics & Reporting", image: "https://tse2.mm.bing.net/th/id/OIP.lmFZI0M16R7f8WYgW9rUtQHaEU?rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Google Analytics", "Tableau"], welearnFromit: "We learned about analyzing data and generating reports to measure marketing performance.", features: ["Data Visualization", "Performance Metrics", "Reporting Tools"], Challanges: "Interpreting data accurately and making data-driven decisions." }
      ]
    },
    {
      title: "Graphic Design",
      gif: "https://lottie.host/34c1d4c5-c631-421f-9847-6c25c2dd8ab6/vC4BlDh8SF.lottie",
      items: [
        { title: "Logos", image: "https://tse2.mm.bing.net/th/id/OIP.UuiezTipa1_GlJWKpyg09AHaEJ?rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Adobe Illustrator", "CorelDRAW"], welearnFromit: "We learned about creating unique and memorable brand identities.", features: ["Vector Graphics", "Brand Identity", "Scalability"], Challanges: "Ensuring brand consistency across different platforms." },
        { title: "UI Mockups", image: "https://tse1.mm.bing.net/th/id/OIP.PqPd3LvjLTHZK05yGek_jwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" , Technology: ["Figma", "Sketch"], welearnFromit: "We learned about designing user interfaces and creating interactive mockups.", features: ["Interactive Prototypes", "Design Collaboration", "User Testing"], Challanges: "Balancing aesthetics with usability and ensuring responsive design." },
        { title: "Social Media Creatives", image: "https://mir-s3-cdn-cf.behance.net/project_modules/fs/96d16d75094647.639aa8bdd07ac.jpg", Technology: ["Canva", "Adobe Spark"], welearnFromit: "We learned about creating visually appealing graphics for social media platforms.", features: ["Template Design", "Brand Consistency", "Engagement Boost"],Challanges: "Adapting designs for different social media formats and maintaining engagement." },
        { title: "Pitch Decks", image: "https://tse1.mm.bing.net/th/id/OIP.OGs79xH_kfsWtoRUISgqNwAAAA?rs=1&pid=ImgDetMain&o=7&rm=3" , Technology: ["PowerPoint", "Google Slides"], welearnFromit: "We learned about designing effective presentations for business pitches.", features: ["Slide Design", "Data Visualization", "Storytelling"] , Challanges: "Creating a compelling narrative and ensuring visual coherence throughout the presentation." },
        { title: "Brochures & Flyers", image: "https://tse3.mm.bing.net/th/id/OIP.BPWZeAPaiTnmjsdEXMUCDwHaFU?w=3388&h=2431&rs=1&pid=ImgDetMain&o=7&rm=3", Technology: ["Adobe InDesign", "Canva"], welearnFromit: "We learned about creating informative and visually appealing print materials.", features: ["Print Design", "Layout Design", "Brand Promotion"] , Challanges: "Ensuring print quality and managing different paper sizes and formats." },
        { title: "Branding Kits", image: "https://tse4.mm.bing.net/th/id/OIP.NFHiZqVQ0L8tGle8tWKIHQHaF1?rs=1&pid=ImgDetMain&o=7&rm=3" ,Technology:["Adobe Illustrator", "Photoshop"], welearnFromit: "We learned about creating comprehensive branding guidelines and assets.", features: ["Brand Guidelines", "Logo Variations", "Color Palettes"] , Challanges: "Ensuring brand consistency across different mediums and platforms." },


      ]
    }
  ];

  return (
    <div className="card-main">
      <motion.p
        className="main-heading-card text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: false, amount: 0.5 }}
        style={{ marginTop: "15px" }}
      >
        Our Project Based On
      </motion.p>

      <div className="container">
        <div className="row justify-content-center card2 py-5">
          {projectData.map((item, index) => (
            <motion.div
              key={index}
              className="card-project col-lg-3 col-md-6 col-sm-12 py-3"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: false, amount: 0.5 }}
              whileHover={{ scale: 1.05 }}
              style={{ cursor: "pointer" }}
              onClick={() => handleToggle(item)}
            >
              <h3 className="card-title text-center">{item.title}</h3>

              <motion.div className="in" transition={{ type: "spring", stiffness: 200 }}>
                <DotLottieReact
                  src={item.gif}
                  loop
                  autoplay
                />
                <div
                  className="view-more-icon1 d-flex justify-content-center align-items-center gap-2 mt-2"
                  onClick={() => handleToggle(item)}
                  style={{ cursor: "pointer" }}
                >
                  <span>View More</span>
                  <FaChevronDown />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
