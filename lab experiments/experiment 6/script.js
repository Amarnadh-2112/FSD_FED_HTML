
async function loadRestaurants() {

    try {
        // Fetch data from JSON file
        const response = await fetch("restaurants.json");

        if (!response.ok) {
            throw new Error("Failed to load restaurant data");
        }

        // Convert response into JSON
        const restaurants = await response.json();

        // Get HTML section
        const list = document.getElementById("restaurantList");

        list.innerHTML = "<h2>Restaurant Details</h2>";

        // Display restaurant details
        restaurants.forEach(restaurant => {

            const div = document.createElement("div");

            div.className = "restaurant";

            div.innerHTML = `
                <h3>${restaurant.name}</h3>
                <p>Category: ${restaurant.category}</p>
                <p>Location: ${restaurant.location}</p>
            `;

            list.appendChild(div);

        });

    } catch (error) {

        document.getElementById("restaurantList").innerHTML =
            "<p>Error loading restaurants: " + error.message + "</p>";

    }
}
