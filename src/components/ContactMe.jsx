import { Facebook, Github, Instagram, Mail,  } from 'lucide-react'
import {  FaTiktok, FaWhatsapp } from 'react-icons/fa6'
import React from 'react'
import { BsSnapchat } from 'react-icons/bs'

const ContactMe = () => {
  return (

    <section className='min-h-screen bg-gray-500 flex items-center flex-col '>
      <h1 className='text-3xl sm:text-5xl p-5 font-semibold text-white'>Contact Me</h1>

      <div className='grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4 sm:gap-10 mt-6 p-8 '>
        <div className='bg-gray-800 text-white p-5 rounded-3xl '>
          <h1>In Need of a modern and scalable website</h1>
          <p>Reach Out to Me</p>
         
          <div className= 'space-y-4 mt-4 '>
            
            {/* REACH OUT CARDS */}
            
            <div className='flex items-center gap-3 bg-white/20 border-1-white/20 p-2 rounded-2xl text-gray-200'>
              <div>
               <FaWhatsapp size={25}/>
              </div>
              <div>
                <h3>
                  SMS / whatsApp
                </h3>
                <p>+233557207554</p>
              </div>
            </div>
            
            <div className='flex items-center gap-3 bg-white/20 border-1-white/20 p-2 rounded-2xl text-gray-200'>
              <div>
               <Mail/>
              </div>
              <div>
                <h3>
                  Email
                </h3>
                <p>ishaqidris95@gmail.com</p>
              </div>
            </div>

            <div className='flex items-center gap-3 bg-white/20 border-1-white/20 p-2 rounded-2xl text-gray-200'>
              <div>
               <Mail/>
              </div>
              <div>
                <h3>
                  Email
                </h3>
                <p>ishaqidris95@gmail.com</p>
              </div>
            </div>

          {/* SOCIALS */}

            <div className='space-y-3 text-gray-300'> 
              <p>FOLLOW ME ON</p>
              <div className='flex items-center justify-evenly'>
                <Facebook size={15}/>
                <BsSnapchat size={15}/>
                <Instagram size={15}/>
                <FaTiktok size={15}/>
              </div>
            </div>

            <div></div>
          </div>
        </div>
        <div className='p-6 text-whiteshadow-2xl bg-white rounded-2xl shadow-2xl  '>
          <div className='flex items-center justify-between'>
            <div className=''>
               <h1 className='text-2xl sm:text-3xl'>Got any Query?</h1>
                <p className='text-gray-600'>Get In Touch</p>
            </div>
            <span className='hidden sm:flex items-center justify-center gap-3 bg-gray-800/20 px-4 py-1 rounded-3xl backdrop-blur-3xl '>
              <span className='h-1 w-1 sm:h-2 sm:w-2  bg-green-500 rounded-full'></span>
              Im available
            </span>
          </div>
          
          <form className='space-y-6 mt-4'>
            <div className='flex gap-4  '>
              <input type="text" placeholder='First Name' className='bg-gray-4 p-2 px-3 border border-gray-500 placeholder-gray-400 outline-none rounded-2xl w-full' />
              <input type="text" placeholder='Last Name' className='bg-gray-4 p-2 px-3 border border-gray-500 placeholder-gray-400 outline-none rounded-2xl w-full' />
            </div>
            <div className='flex gap-4 '>
              <input type="text" placeholder='Email' className='bg-gray-4 p-2 px-3  border border-gray-500 placeholder-gray-400 outline-none rounded-2xl w-full' />
              <input 
                type="tel"
                placeholder='023456789' 
                pattern='+233'
                className='bg-gray-4 p-2 px-3 border border-gray-500 placeholder-gray-400 outline-none rounded-2xl w-full focus:ring-2 focus:ring-green-500' />
            </div>
            <textarea placeholder='Your Message' className='bg-gray-4 p-2 px-3 border border-gray-500 placeholder-gray-400 outline-none rounded-2xl w-full' rows={5}></textarea>
            <button className='bg-gray-800 hover:bg-gray-700 w-full p-3 text-white rounded-2xl mt-4 cursor-pointer'>Submit Inqury</button>
          </form>
        </div>
      </div>


    </section>
  )
}

export default ContactMe
