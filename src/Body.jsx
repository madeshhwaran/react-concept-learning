import React from 'react'
import RestaurantCard from './RestaurantCard.jsx'
import { useState, useEffect } from 'react'
// import { restaurantList } from './mockData.jsx'
import Shimmer from './Shimmer.jsx';

function Body() {

    const [listOfRestuarant, setListOfRestuarant] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=11.22030&lng=78.16630&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");

        const json = await data.json();

        const restaurants =
            json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

        setListOfRestuarant(restaurants || []);
    }

    if (listOfRestuarant.length === 0) {
        return <Shimmer />
    }

    return listOfRestuarant.length === 0 ? (
        <Shimmer />
    ) : (
        <div className='body'>
            <div className='filter'>
                <button className='filter-btn'
                    onClick={() => {
                        const filteredLists = listOfRestuarant.filter((res) => res.info.avgRating > 4)
                        setListOfRestuarant(filteredLists)
                    }}>Top Rated Restuarant</button>
            </div>
            <div className='res-container'>
                {listOfRestuarant.map((restaurant) => (
                    <RestaurantCard key={restaurant.info.id} resData={restaurant} />))}
            </div>
        </div>
    )
}

export default Body