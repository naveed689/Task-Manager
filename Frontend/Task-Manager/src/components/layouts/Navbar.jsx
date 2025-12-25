import React, { useEffect, useState } from 'react';
import { HiOutlineX, HiOutlineMenu } from "react-icons/hi";
import SideMenu from './SideMenu';

const Navbar = ({ activeMenu, openSideMenu, setOpenSideMenu }) => {
    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {
        const resize = () => setWidth(window.innerWidth);
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    return (
        <div className="flex gap-5 bg-white border border-b border-gray-200/50 backdrop-blur-[2px] py-4 px-7 sticky top-0 z-30">
            <button
                className="block min-[1050px]:hidden text-black"
                onClick={() => {
                    setOpenSideMenu(!openSideMenu);
                }}
            >
                {openSideMenu ? (
                    <HiOutlineX className="text-2xl"/>
                ) : (
                    <HiOutlineMenu className="text-2xl"/>
                )}
            </button>

            <h2 className="text-lg font-medium text-black">Expense Tracker: {width}</h2>
            
            <div className={
                `fixed top-[61px] z-50 left-0 h-screen w-64 bg-white shadow-md transition-transform duration-300
                ${openSideMenu ? "translate-x-0" : "-translate-x-full"}`}
            >
                <SideMenu activeMenu={activeMenu} isOpen={openSideMenu}/>
            </div>
            
        </div>
    )
}

export default Navbar