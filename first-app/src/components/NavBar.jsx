import React from 'react';
import "./NavBar.css"

const NavBar = () => {
    return (
        <div>
            <nav className='navbar'>
                <ul className='nav-list'>
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
            </nav>
        </div>
    )
}

export default NavBar;