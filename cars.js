document.addEventListener('DOMContentLoaded', () => {
    const filterForm = document.getElementById('car-filters-form');
    const carListings = document.getElementById('car-listings');
    const priceRangeInput = document.getElementById('price-range');
    const priceValueSpan = document.getElementById('price-value');

    const allCars = Array.from(carListings.getElementsByClassName('car-card'));

    // Update the displayed price value as the user drags the range slider
    priceRangeInput.addEventListener('input', () => {
        priceValueSpan.textContent = `₹${priceRangeInput.value}`;
    });

    // Handle form submission for filtering cars
    filterForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent the form from submitting normally

        // Get filter values from the form
        const carType = document.getElementById('car-type').value;
        const maxPrice = parseInt(priceRangeInput.value, 10);
        const transmission = document.querySelector('input[name="transmission"]:checked').value;

        // Loop through all car cards and show/hide them based on the filters
        allCars.forEach(car => {
            const carPrice = parseInt(car.querySelector('.price-amount').textContent.replace('₹', ''), 10);
            const carTypeAttribute = car.querySelector('.car-type').textContent.toLowerCase().includes(carType) || carType === 'all';
            const carTransmission = car.querySelector('.car-type').textContent.toLowerCase().includes(transmission) || transmission === 'any';

            const meetsFilters = carPrice <= maxPrice && carTypeAttribute && carTransmission;

            if (meetsFilters) {
                car.style.display = 'block'; // Show the car card
            } else {
                car.style.display = 'none'; // Hide the car card
            }
        });
    });
});