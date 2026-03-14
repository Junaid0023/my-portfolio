import React, { useContext, useState } from 'react'
import { useTheme } from '../context/ThemeContext';
import { Menu, Moon, Sun, X } from 'lucide-react';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const [isOpen, setIsOpen] = useState(false)
    return (
        <nav className='fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-6xl'>
            <div className='max-w-6xl mx-auto flex items-center justify-between px-6 py-3  text-white  bg-slate-700/40 backdrop-blur-md border border-white/20 shadow-sm rounded-full '>
                <div className='text-2xl font-semibold'>
                    <a href="/">Junaid</a>
                </div>


                <div className='flex items-center justify-center gap-6 text-lg'>
                    {/* desk top NavLinks */}
                    <div className='hidden sm:flex gap-5'>
                        <a href="/" className='text-base text-gray-300 hover:text-gray-100'>Home</a>
                        <a href="#about" className='text-base text-gray-300 hover:text-gray-100'>About</a>
                        <a href="#projects" className='text-base text-gray-300 hover:text-gray-100'>Projects</a>

                    </div>

                    {/* themeToggle */}
                    <button
                        className='cursor-pointer transition-all duration-300 rounded-full bg-teal-300/10 p-1 text-gray-300'
                        onClick={toggleTheme}
                    >
                        {theme === "light" ? <Moon size={20}/> : <Sun size={20}/>}
                    </button>
                    <button
                        className='flex sm:hidden'
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={30}/> : <Menu size={30}/>}
                    </button>

                </div>
            </div>

            {/* moble NavLinks */}
            {isOpen && (
                <div className='w-full flex flex-col px-4 py-9 gap-5 text-center mt-2  bg-slate-700/40 backdrop-blur-md border border-white/20 shadow-sm text-gray-400 animate-fade-in rounded-lg transition-all duration-300'>
                    <a href="/" onClick={() => setIsOpen(false)} className='text-lg '>Home</a>
                    <a href="#about" onClick={() => setIsOpen(false)} className='text-lg '>About</a>
                    <a href="#projects" onClick={() => setIsOpen(false)} className='text-lg '>Projects</a>
                <button className='px-6 py-3  bg-teal-700  rounded-lg text-white hover:bg-teal-500 transition duration-300 mt-5'>Contact Me</button>

            </div>
        )}
        </nav>
    )
}

export default Navbar
