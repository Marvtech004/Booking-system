document.getElementById('bookBtn').addEventListener('click', function() {
    // 1. Get elements
    const service = document.getElementById('serviceSelect');
    const date = document.getElementById('bookingDate').value;
    const status = document.getElementById('statusMessage');

    // 2. Extract Data
    const selectedText = service.options[service.selectedIndex].text;
    const price = service.value;

    // 3. Validation
    if (price === "0" || date === "") {
        alert("Please select both a service and a date.");
        return;
    }

    // 4. Update Summary Panel
    document.getElementById('sumService').innerText = selectedText.split(' (')[0];
    document.getElementById('sumDate').innerText = date;
    document.getElementById('sumCost').innerText = `$${price}`;

    // 5. Show Success Message
    status.innerText = "Booking Confirmed! We will see you then.";
    status.className = "success";
    
    // Optional: Log data to console (like a mini database)
    console.log(`New Booking: ${selectedText} on ${date}`);
});