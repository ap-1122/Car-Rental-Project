 // book.js

document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    // The carNameInput variable is now a select element
    const carNameSelect = document.getElementById('car-name');

    
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevent default form submission

        // Get form data
        const formData = {
            carName: carNameSelect.value, // Get value from the select element
            fullName: document.getElementById('full-name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            pickupDate: document.getElementById('pickup-date').value,
            returnDate: document.getElementById('return-date').value,
            paymentMethod: document.getElementById('payment-method').value,
            bookingDate: new Date().toISOString()
        };

        // Basic validation: Check if dates are valid
        const pickupDate = new Date(formData.pickupDate);
        const returnDate = new Date(formData.returnDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (pickupDate < today) {
            Swal.fire({
                icon: "error",
                title: "Invalid Date",
                text: "Pickup date cannot be in the past."
            });
            return;
        }

        if (returnDate <= pickupDate) {
            Swal.fire({
                icon: "error",
                title: "Invalid Dates",
                text: "Return date must be after the pickup date."
            });
            return;
        }

        // Save data to local storage
        let bookings = JSON.parse(localStorage.getItem('pratapRidesBookings')) || [];
        bookings.push(formData);

        localStorage.setItem('pratapRidesBookings', JSON.stringify(bookings));

        // Display success message using SweetAlert
        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Booking Confirmed!",
            showConfirmButton: false,
            timer: 3000
        });
        
        // Clear the form after successful submission
        bookingForm.reset();
        // The select menu will automatically reset to the first option
    });
});