import React from "react";
import heroImage from "../assets/images/portfolio hero1.jpg";
import { Facebook, Github, InstagramIcon } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center bg-white dark:bg-slate- transition-colors duration-300 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6 py-12 md:px-12 w-full flex flex-col md:flex-row items-center gap-12 ">
       
        {/* LEFT CONTENT */}
        <div className="flex-1 mt-30 sm:mt-2 sm:py-0 text-center md:text-left ">
          <p className="text-gray-400">
            Hi, I'm Ishaq
          </p>
          <h1 className="text-white text-5xl sm:text-5xl font-semibold leading-tight">A <span className="text-teal-500">Frontend Developer</span> Focused on Building Clean & Interactive Web Experiences</h1>

          <p className="mt-6 text-sm sm:text-base text-gray-400 max-w-xl mx-auto md:mx-0">
            With over a year of hands-on experience in JavaScript and React,
            I turn ideas into responsive, high-performing web applications
            that deliver real value.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="px-6 py-3 bg-teal-500 text-white rounded-lg  transition duration-300 shadow-md hover:bg-transparent border border-teal-400 cursor-pointer">
              View My Work
            </button>

            <button className="px-6 py-3 border border-teal-700  rounded-lg text-white hover:bg-teal-500 transition duration-300 cursor-pointer">
              Contact Me
            </button>
          </div>

          {/* SOCIALS */}
          <div className="mt-8 flex items-center justify-center md:justify-start gap-4">
            <span className="text-zinc-400">Follow me On</span>

            <div className="h-10 w-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center  text-teal-500 hover:text-white transition cursor-pointer">
              <Facebook size={18} />
            </div>

            <div className="h-10 w-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center text-teal-500 hover:text-white transition cursor-pointer">
              <Github size={18} />
            </div>

            <div className="h-10 w-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center  text-teal-500 hover:text-white transition cursor-pointer">
              <InstagramIcon size={18} />
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 border sm:py">
          <img
            src={heroImage}
            alt="Ishaq Portfolio"
            className="w-full max-w-md mx-auto rounded-xl shadow-xl h-auto"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;