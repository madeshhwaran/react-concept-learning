# React Food Delivery App

A practice project built with React and Vite to learn core React concepts step by step.

## Tech Stack
- React
- Vite

## React Concepts Learned
- [x] **Project Setup:** Created a React app using Vite and understood the basic folder structure.
- [x] **Components:** Built modular UI components (`Header`, `Body`, `RestaurantCard`).
- [x] **Handling Images:** Learned when to use local image imports vs. CDN URLs for dynamic data.
- [x] **Props:** Passed dynamic data from parent (`Body`) to child (`RestaurantCard`) and used destructuring to keep code clean.
- [x] **Config-Driven UI:** Understood how real-world apps control the UI dynamically using backend JSON data.
- [x] **Nested Data & Optional Chaining (`?.`):** Passed nested restaurant objects as props and safely extracted values using destructuring and optional chaining.
- [x] **Named Exports & Dynamic Images:** Stored mock data and `CDN_URL` in a separate file (`mockData.jsx`), imported them using named imports, and combined `CDN_URL + cloudinaryImageId` to load images.
- [x] **Rendering Lists with `.map()` & `key`:** Dynamically rendered multiple `RestaurantCard` components from an array using `.map()` and assigned a unique `key` (`restaurant.info.id`) to each card.
- [x] **State Management (`useState`) & Filtering:** Managed dynamic restaurant data using the `useState` hook and added a "Top Rated Restaurants" button with `onClick` and `.filter()` to update the UI when filtering restaurants with `avgRating > 4`.