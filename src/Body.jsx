import RestaurantCard from './RestaurantCard.jsx'
import { useState, useEffect } from 'react'
// import { restaurantList } from './mockData.jsx'
import Shimmer from './Shimmer.jsx';

function Body() {

    const [listOfRestuarant, setListOfRestuarant] = useState([]);
    const [filteredRestuarant, setFilteredRestuarant] = useState([]);

    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=11.22030&lng=78.16630&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");

        const json = await data.json();
        console.log(json)

        const restaurants =
            json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants || json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

        setListOfRestuarant(restaurants);
        setFilteredRestuarant(restaurants);
    }

    return listOfRestuarant.length === 0 ? (
        <Shimmer />
    ) : (
        <div className='body'>
            <div className='filter'>
                <div className='search'>
                    <input type="text" className='search-box' value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                    <button onClick={() => {
                        const filteredRestuarant = listOfRestuarant.filter((res) =>
                            res.info.name.toLowerCase().includes(searchText.toLowerCase())
                        );
                        setFilteredRestuarant(filteredRestuarant)
                    }}>Search</button>
                </div>
                <button className='filter-btn'
                    onClick={() => {
                        const filteredLists = listOfRestuarant.filter((res) =>
                            res.info.avgRating > 4.3)
                        setFilteredRestuarant(filteredLists)
                    }}>Top Rated Restuarant</button>
            </div>
            <div className='res-container'>
                {filteredRestuarant.map((restaurant) => (
                    <RestaurantCard key={restaurant.info.id} resData={restaurant} />))}
            </div>
        </div>
    )
}

export default Body