# React Food Delivery App

A practice project built with React and Vite to learn core React concepts step by step, transitioning from static mock data to live API integration.

## Tech Stack

- React
- Vite
- JavaScript (ES6+)
- CSS

## React Concepts Learned

- [x] **Project Setup:** Created a React app using Vite and understood the basic folder structure.
- [x] **Components:** Built modular UI components (`Header`, `Body`, `RestaurantCard`).
- [x] **Handling Images:** Learned when to use local image imports vs. CDN URLs for dynamic data.
- [x] **Props:** Passed dynamic data from parent (`Body`) to child (`RestaurantCard`) and used destructuring to keep code clean.
- [x] **Config-Driven UI:** Understood how real-world apps control the UI dynamically using backend JSON data.
- [x] **Nested Data & Optional Chaining (`?.`):** Passed nested restaurant objects as props and safely extracted deep API values without crashing the app.
- [x] **Named Exports & Dynamic Images:** Stored mock data and `CDN_URL` in a separate file (`mockData.jsx`), imported them using named imports, and combined `CDN_URL + cloudinaryImageId` to load images.
- [x] **Rendering Lists with `.map()` & `key`:** Dynamically rendered multiple `RestaurantCard` components from an array using `.map()` and assigned a unique `key` (`restaurant.info.id`) to each card.
- [x] **State Management (`useState`) & Filtering:** Managed dynamic restaurant data using the `useState` hook and added a "Top Rated Restaurants" button with `onClick` and `.filter()` to update the UI when filtering restaurants with `avgRating > 4`.
- [x] **Architecture & API Loading Strategy:** Understood Monolith vs. Microservices architecture and implemented React's preferred **`Load → Render → API → Re-render`** data-fetching flow.
- [x] **`useEffect` Hook:** Learned how `useEffect` runs side effects after component render and used an empty dependency array (`[]`) to fetch data once on initial load.
- [x] **Live Swiggy API Integration:** Replaced static mock data with real-time restaurant data using `fetch()` and `async/await`, mapping live API properties like `sla.deliveryTime` and `costForTwo`.
- [x] **CORS (Cross-Origin Resource Sharing):** Understood browser security restrictions for cross-origin requests and resolved local CORS blocks during development.
- [x] **Conditional Rendering & Shimmer UI:** Built a `Shimmer` skeleton component and used conditional rendering to display placeholder cards while waiting for live API data.
- [x] **State Toggling & Conditional UI (`Header`):** Practiced boolean state (`useState`) to toggle between Login/Logout buttons and conditionally render elements using ternary (`? :`) and logical AND (`&&`) operators.
- [x] **Component Re-rendering & Reconciliation:** Understood how `setState` triggers component re-renders, creates fresh `const` variables, and uses the Virtual DOM & Diff Algorithm to update only changed elements in the Real DOM.
- [x] **Restaurant Search & Controlled Input (`Body`):** Implemented a case-insensitive search bar using a controlled `<input>` (`value` + `onChange`) and `.toLowerCase().includes()`.
- [x] **Two-State Filtering Pattern:** Separated `listOfRestuarant` (master API data) and `filteredRestuarant` (UI display state) to preserve original data across multiple searches and prevent false Shimmer renders.

## Running Locally (CORS Note)

This project fetches live data from Swiggy's API. To prevent browser CORS blocks on `localhost`, enable the **Allow CORS** browser extension (or configure a Vite proxy in `vite.config.js`) while running `npm run dev`.
