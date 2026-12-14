import React from 'react'
import siteLogo from './assets/logo.png'
import { useState } from 'react'

function Header() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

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
                    <button className='login-btn'
                        onClick={() => {
                            setIsLoggedIn(!isLoggedIn)
                        }}
                    >{isLoggedIn ? "Logout" : "Login"}</button>
                </ul>
            </div>
        </div>
    )
}

export default Header