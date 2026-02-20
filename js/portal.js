// Portal Form Submissions
document.getElementById('formOldPayment')?.addEventListener('submit', function (e) {
    e.preventDefault();
    submitStatus('old');
});

document.getElementById('formNewPayment')?.addEventListener('submit', function (e) {
    e.preventDefault();
    submitStatus('new');
});

function submitStatus(type) {
    const portalStatus = document.getElementById('portalStatus');
    const oldForm = document.getElementById('oldForm');
    const newForm = document.getElementById('newForm');
    const tabs = document.querySelector('.tabs');

    // Hide forms and tabs
    oldForm.style.display = 'none';
    newForm.style.display = 'none';
    tabs.style.display = 'none';

    // Show confirmation
    portalStatus.style.display = 'block';

    // In real app, upload files to Firebase Storage first, then save metadata to Firestore
    console.log(`Submitted ${type} payment request`);
}
