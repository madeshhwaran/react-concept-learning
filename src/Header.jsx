import React from 'react'
import siteLogo from './assets/logo.png'

function Header() {
    return (
        <div className='header'>
            <div className='logo-container'>
                <img src={siteLogo} alt="logo" className='logo' />
            </div>
            <div className='nav-items'>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact US</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    )
}

export default Header