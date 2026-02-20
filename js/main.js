// Main Lead Capture Form
document.getElementById('leadForm')?.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        city: document.getElementById('city').value,
        policy: document.getElementById('policy').value,
        message: document.getElementById('message').value,
        timestamp: new Date().toISOString()
    };

    console.log('Saving Lead:', formData);

    // In a real app, this would send to Firebase
    // For now, we simulate success
    const status = document.getElementById('formStatus');
    status.innerText = "Submitting...";
    status.style.display = "block";
    status.style.color = "var(--primary)";

    setTimeout(() => {
        status.innerText = "Thank you! Our agent will contact you soon.";
        status.style.color = "#27ae60";
        document.getElementById('leadForm').reset();
    }, 1500);
});

// Visitor Tracking (Basic)
function trackVisitor() {
    const visitorData = {
        path: window.location.pathname,
        referrer: document.referrer,
        userAgent: navigator.userAgent,
        time: new Date().toLocaleString()
    };

    let visitors = JSON.parse(localStorage.getItem('visitor_history') || '[]');
    visitors.push(visitorData);
    localStorage.setItem('visitor_history', JSON.stringify(visitors));
}

window.onload = trackVisitor;
