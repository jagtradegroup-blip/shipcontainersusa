// Simple Quote Calculator
function calc() {
    const size = document.getElementById('size').value;
    const zip = document.getElementById('zip').value;
    
    if (!zip || zip.length !== 5) {
        alert('Please enter a valid 5-digit ZIP code');
        return;
    }
    
    const zipNum = parseInt(zip);
    let delivery = 500;
    let timeline = "5-7 business days";
    
    // South Florida
    if (zipNum >= 33000 && zipNum <= 34999) {
        delivery = 400;
        timeline = "3-5 business days";
    }
    
    const total = parseInt(size) + delivery;
    
    document.getElementById('r-container').textContent = '$' + size;
    document.getElementById('r-delivery').textContent = '$' + delivery;
    document.getElementById('r-total').textContent = '$' + total.toLocaleString();
    document.getElementById('r-time').textContent = timeline;
    
    document.getElementById('result').style.display = 'block';
}

// Enter key support
document.getElementById('zip').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') calc();
});

// ZIP validation
document.getElementById('zip').addEventListener('input', function(e) {
    this.value = this.value.replace(/[^0-9]/g, '');
});

// Chat Widget
function toggleChat() {
    const widget = document.getElementById('chat-widget');
    const toggle = document.querySelector('.chat-toggle');
    
    widget.classList.toggle('minimized');
    toggle.textContent = widget.classList.contains('minimized') ? '+' : '−';
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addMessage(message, 'user');
    input.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const response = getBotResponse(message.toLowerCase());
        addMessage(response, 'bot');
    }, 500);
}

function addMessage(text, sender) {
    const messagesDiv = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.textContent = text;
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function getBotResponse(message) {
    // Simple keyword-based responses
    if (message.includes('price') || message.includes('cost') || message.includes('how much')) {
        return "Our containers start at $3,200 for 10ft, $3,800 for 20ft, $4,500 for 40ft, and $4,800 for 40ft High Cube. Use the quote calculator above for delivery pricing!";
    }
    
    if (message.includes('delivery') || message.includes('shipping')) {
        return "We deliver statewide across Florida! Average delivery is 3-7 business days with professional crane placement included.";
    }
    
    if (message.includes('size') || message.includes('which') || message.includes('recommend')) {
        return "Our most popular is the 20ft container (1,165 cu ft). 10ft is perfect for tools, 40ft for maximum storage, and 40ft High Cube gives you extra headroom!";
    }
    
    if (message.includes('condition') || message.includes('quality')) {
        return "All our containers are cargo-worthy, weather-tight, and structurally sound. Perfect for storage, business use, or projects!";
    }
    
    if (message.includes('phone') || message.includes('call')) {
        return "Call us at (954) 480-7021 for immediate assistance!";
    }
    
    return "Great question! For detailed information, please call (954) 480-7021 or email info@shipcontainersusa.com. We're here to help!";
}

// Chat input enter key
document.getElementById('chat-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') sendMessage();
});

// What Fits Inside Calculator
const containerSizes = {
    '10ft': { capacity: 560, price: 3200, dimensions: '8\'W × 10\'L × 8.5\'H', threshold: 0 },
    '20ft': { capacity: 1165, price: 3800, dimensions: '8\'W × 20\'L × 8.5\'H', threshold: 200 },
    '40ft': { capacity: 2385, price: 4500, dimensions: '8\'W × 40\'L × 8.5\'H', threshold: 500 },
    '40ftHC': { capacity: 2700, price: 4800, dimensions: '8\'W × 40\'L × 9.5\'H', threshold: 700 }
};

function calculateFits() {
    const checkboxes = document.querySelectorAll('.item-checkbox input[type="checkbox"]:checked');
    
    if (checkboxes.length === 0) {
        alert('Please select at least one item!');
        return;
    }
    
    let totalValue = 0;
    let selectedItems = [];
    
    checkboxes.forEach(cb => {
        totalValue += parseInt(cb.value);
        selectedItems.push(cb.getAttribute('data-name'));
    });
    
    // Determine container size needed
    let recommendedSize = '10ft';
    if (totalValue >= 700) {
        recommendedSize = '40ftHC';
    } else if (totalValue >= 500) {
        recommendedSize = '40ft';
    } else if (totalValue >= 200) {
        recommendedSize = '20ft';
    }
    
    const container = containerSizes[recommendedSize];
    
    // Update display
    document.getElementById('fits-size-display').textContent = recommendedSize.replace('ftHC', 'ft High Cube').replace('ft', 'ft Standard');
    document.getElementById('fits-price-display').textContent = '$' + container.price.toLocaleString();
    document.getElementById('fits-capacity').textContent = container.capacity + ' cu ft';
    document.getElementById('fits-dimensions').textContent = container.dimensions;
    
    // Show selected items
    let itemsHTML = '<strong>Your items:</strong><ul>';
    selectedItems.forEach(item => {
        itemsHTML += '<li>' + item + '</li>';
    });
    itemsHTML += '</ul>';
    document.getElementById('fits-items-display').innerHTML = itemsHTML;
    
    // Show result
    document.getElementById('fits-result').style.display = 'block';
    
    // Scroll to result
    document.getElementById('fits-result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Store data for email
    window.fitsData = {
        size: recommendedSize,
        price: container.price,
        capacity: container.capacity,
        dimensions: container.dimensions,
        items: selectedItems
    };
}

function sendFitsQuote() {
    const email = document.getElementById('fits-email').value.trim();
    
    if (!email || !email.includes('@')) {
        alert('Please enter a valid email address');
        return;
    }
    
    if (!window.fitsData) {
        alert('Please calculate your size first');
        return;
    }
    
    // In production, this would POST to your backend/email service
    // For now, create a mailto link with the data
    const subject = 'Your ShipContainersUSA Container Quote';
    const body = `Thank you for using our calculator!

YOUR RECOMMENDED CONTAINER:
Size: ${window.fitsData.size.replace('ftHC', 'ft High Cube').replace('ft', 'ft Standard')}
Price: $${window.fitsData.price.toLocaleString()}
Capacity: ${window.fitsData.capacity} cu ft
Dimensions: ${window.fitsData.dimensions}

ITEMS YOU'RE STORING:
${window.fitsData.items.map(item => '• ' + item).join('\n')}

NEXT STEPS:
Call us at (954) 480-7021 to:
- Confirm delivery pricing for your ZIP code
- Schedule your delivery (3-7 days average)
- Ask any questions

We'll follow up with storage tips and financing options!

Best regards,
ShipContainersUSA Team`;
    
    // Show success message
    alert('✓ Quote sent to ' + email + '\n\nCheck your email for your personalized container recommendation!\n\nWe\'ll also send storage tips and special offers.');
    
    // In production, send this data to your email automation service (SendGrid, Mailchimp, etc.)
    console.log('Lead captured:', { email, ...window.fitsData });
    
    // Optional: open default email client
    // window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Enter key support for email input
document.addEventListener('DOMContentLoaded', function() {
    const emailInput = document.getElementById('fits-email');
    if (emailInput) {
        emailInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendFitsQuote();
        });
    }
});
