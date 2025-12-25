import React, { useContext, useState } from 'react'
import { UserContext } from '../../context/userContext';
import Navbar from './Navbar';
import SideMenu from './SideMenu';

const DashboardLayout = ({ children, activeMenu }) => {
    const user = useContext(UserContext);
    const[openSideMenu, setOpenSideMenu] = useState(false);

    return (
        <div className="">
            <Navbar 
                activeMenu={activeMenu} 
                openSideMenu={openSideMenu}
                setOpenSideMenu={setOpenSideMenu}
            />

            {user && (
                <div className="flex">
                    <div className="max-[1050px]:hidden">
                        <SideMenu activeMenu={activeMenu}/>
                    </div>

                    <div className="grow mx-5">{children}</div>
                </div>
            )}
        </div>
    )
};

export default DashboardLayout