import React from 'react'
import RestaurantCard from './RestaurantCard.jsx'
import { useState } from 'react'
import {restaurantList} from './mockData.jsx'

function Body() {

    const [ listOfRestuarant, setListOfRestuarant ] = useState(restaurantList);

    return (
        <div className='body'>
            <div className='filter'>
                <button className='filter-btn'
                    onClick={() => {
                        const filteredLists = listOfRestuarant.filter((res) => res.info.avgRating > 4)

                        setListOfRestuarant(filteredLists)

                    }}>Top Rates Restuarant</button>
            </div>
            <div className='res-container'>
                {listOfRestuarant.map((restaurant) => (
                    <RestaurantCard key={restaurant.info.id} resData={restaurant} />))}
            </div>
        </div>
    )
}

export default Body