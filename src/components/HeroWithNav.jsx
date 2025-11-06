import React, { useEffect, useState } from 'react';
import { IoSearchSharp } from "react-icons/io5";
import { MdOutlineAttachEmail } from "react-icons/md";
import Divider from '@mui/material/Divider';
import { Link } from 'react-router-dom';


const HeroWithNav = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > window.innerHeight);
        }
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    return (
        <>
            {/* <div className="bg-yellow-400 text-black text-center text-sm py-1">
                Limited time deal: Free shipping on orders over $50!
            </div> */}

            <header className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${scrolled ? 'bg-white shadow' : 'bg-transparent'}`}>
                <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                    <div className={`font-bold text-xl transition-colors duration-300 ${scrolled ? 'text-black' : 'text-white'}`}>
                        MEMOIR
                    </div>
                    <div className={`flex gap-10 font-medium text-sm transition-colors duration-300 ${scrolled ? 'text-black' : 'text-white'}`}>
                        <p className='cursor-pointer'>SHOP</p>
                        <p className='cursor-pointer'>BEST SELLERS</p>
                        <p className='cursor-pointer'>JOURNAL</p>
                        <p className='cursor-pointer'>PAGES</p>
                    </div>
                    <div className={`flex gap-5 text-sm font-medium transition-colors duration-300 ${scrolled ? 'text-black' : 'text-white'}`}>
                        <p className='cursor-pointer'>UNITED STATES</p>
                        <Link to='/login' className='cursor-pointer'>LOGIN</Link>
                        <p className='cursor-pointer'><IoSearchSharp size={20} /></p>
                        <p className='cursor-pointer'><MdOutlineAttachEmail size={20} /></p>
                    </div>
                </nav>
                <Divider sx={{
                    backgroundColor: 'white',
                    marginLeft: 2,
                    marginRight: 2,
                }} />
            </header>


            <section
                className="h-screen bg-cover bg-center  flex flex-col justify-center items-center text-white text-center px-4"
                style={{ backgroundImage: "url('https://images.pexels.com/photos/9834555/pexels-photo-9834555.jpeg')" }}
            >

                <p className="mt-4 text-xl max-w-xl drop-shadow-lg">
                    LIMITED SALE
                </p>

                <h1 className="text-5xl font-bold drop-shadow-lg max-w-3xl">
                    SPRING / SUMMER SALE 2025
                </h1>
                <button className="mt-10 font-normal text-md">
                    All the spring 2024 Ready-to-Wear fashion show coverage in one place.
                </button>
            </section>

            <section className="h-screen bg-cover bg-center  flex flex-col justify-center items-center text-white text-center px-4 bg-white" >

            </section>
        </>
    );
}

export default HeroWithNav;
