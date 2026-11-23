import React from 'react'
import RestaurantCard from './RestaurantCard.jsx'

function Body() {
    return (
        <div className='body'>
            <div className='Search'>Search</div>
            <div className='res-container'>
                <RestaurantCard resName="Madesh foods" cuisine="Briyani" starRating="4.4" deliveryTime=" 45mins" />
                <RestaurantCard resName="Siva foods" cuisine="Egg Briyani" starRating=" 4.5" deliveryTime= "30mins" />
            </div>
        </div>
    )
}

export default Body