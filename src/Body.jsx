import React from 'react'
import RestaurantCard from './RestaurantCard.jsx'
import { restaurantList } from './mockData'

function Body() {

    return (
        <div className='body'>
            <div className='Search'>Search</div>
            <div className='res-container'>
                {restaurantList.map((restaurant) => (
                    <RestaurantCard key={restaurant.info.id} resData={restaurant} />))}
            </div>
        </div>
    )
}

export default Body