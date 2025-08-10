
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Collect form data
    var name = this.querySelector('input[placeholder="Your Name"]').value;
    var email = this.querySelector('input[placeholder="Email Address"]').value;
    var phone = this.querySelector('input[placeholder="Phone"]').value;
    var subject = this.querySelector('input[placeholder="Subject"]').value;
    var message = this.querySelector('.message-input').value;
    
    // Web App URL from Google Apps Script deployment
    var scriptURL = 'https://script.google.com/macros/s/AKfycbxoIQHdiiODNHcnHFsUUjnfxAq5lh-j98v16QIo2pGtIopt12wzCbBSutFAqjq5UAFUNQ/exec';
    
    // Send data to Google Apps Script
    fetch(scriptURL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify({
            name: name,
            email: email,
            phone: phone,
            subject: subject,
            message: message
        })
    })
    .then(response => {
        alert('Message sent successfully!');
        this.reset(); // Clear form
    })
    .catch(error => {
        alert('Error sending message. Please try again.');
        console.error('Error:', error);
    });
});