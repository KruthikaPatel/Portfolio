import { faGithub, faLinkedin, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faFileAlt, faX } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import '../App.css';
import '../index.css';
import About from "./About";
import Contact from "./Contact";
import Experience from "./Experience";
import Projects from "./Projects";

import profile from "../assets/kruthika.jpeg";

const Home = () => {
    return (
      <div   className="bg-gray-900 text-white">
        {/* Hero Section */}
        <section id="home" className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-700 flex items-center justify-center relative">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

      {/* Image Section */}
      <div 
        className="flex justify-center md:justify-end animate-spin-slow hover:scale-110"
        data-aos="zoom-in"
        data-aos-delay="300"
      >
        <img
          src={profile}
          alt="Kruthika"
          className="rounded-full w-64 h-64 object-cover border-4 border-cyan-400 shadow-xl"
        />
      </div>

      {/* Content Section */}
      <div className="w-full text-center md:text-left space-y-8">
        <h1 className="text-5xl font-bold" data-aos="fade-up">
          Hi, I&apos;m <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            Kruthika Patel PS
          </span>
        </h1>

        <p className="text-xl text-gray-300" data-aos="fade-up" data-aos-delay="200">
           MCA student specializing in Data Science and Full-Stack Development. Skilled in Java, Python, and React, with hands-on internship experience building real-world applications.
        </p>

        {/* Social Links */}
        <div className="flex justify-center md:justify-start space-x-6" data-aos="fade-up" data-aos-delay="400">
          <a href="https://github.com/KruthikaPatel">
            <FontAwesomeIcon icon={faGithub} className="w-8 h-8" />
          </a>
          <a href="https://www.linkedin.com/in/kruthika-patel-p-s-4a0769290/">
            <FontAwesomeIcon icon={faLinkedin} className="w-8 h-8" />
          </a>
        </div>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
          <a href="https://1drv.ms/b/c/c577ef12964421a6/IQClzqyGfiHDRYBUJy_MAbx8AV6fYO0V3CHdF28KP-88QOg?e=3anhoQ" className="bg-cyan-600 px-8 py-3 rounded-lg">
            <FontAwesomeIcon icon={faFileAlt} /> Download Resume
          </a>

          <a href="#contact" className="border-2 border-cyan-400 px-8 py-3 rounded-lg">
            <FontAwesomeIcon icon={faEnvelope} /> Contact Me
          </a>
        </div>
      </div>

    </div>
  </div>
</section>

        <Projects/>
<Experience/>
<Contact/>
<About/>

  
        {/* Rest of the sections */}

        {/* Footer Section */}
        <footer className=" bg-gradient-to-br from-gray-900 via-indigo-600 to-blue-700 py-2">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p className="text-gray-200">
                        &copy;{new Date().getFullYear()} Kruthika Patel P S. All rights reserved
                    </p>
                    <div className="mt-2 flex justify-center space-x-6">
                        <a href="https://github.com/KruthikaPatel" className="text-gray-200 hover:text-blue-400 transition-all duration-300">Github</a>
                        <a href="https://www.linkedin.com/in/kruthika-patel-p-s-4a0769290/" className="text-gray-200 hover:text-blue-400 transition-all duration-300">LinkedIn</a>
                      
                    </div>
                </div>
            </footer>
      </div>
    );
  };
  




        

export default Home
