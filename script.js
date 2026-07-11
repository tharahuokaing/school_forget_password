document.getElementById('forgotPasswordForm').addEventListener('submit', (event) => {
    event.preventDefault(); // Stop standard browser page-reload behavior

    // Grab field value and elements
    const email = document.getElementById('email').value.trim();

    // Basic Form Validation Check
    if (!email) {
        showAlert('សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលរបស់អ្នក!', 'error');
        return;
    }

    // Success Simulation Block
    showAlert('តំណភ្ជាប់សម្រាប់កំណត់លេខកូដសម្ងាត់ឡើងវិញ ត្រូវបានផ្ញើទៅកាន់អ៊ីមែលរបស់អ្នកហើយ!', 'success');

    // Simulate database network delay, then route back to login page
    setTimeout(() => {
        // .replace() prevents the user from hitting "Back" to resubmit the form accidentally
        window.location.replace('https://tharahuokaing.github.io/school_login/'); 
    }, 2000);
});

/**
 * Helper Function to cleanly render Alert States
 * @param {string} message - The text to display
 * @param {'error' | 'success'} type - The type of alert
 */
function showAlert(message, type) {
    const alertBox = document.getElementById('formAlert');
    
    alertBox.textContent = message;
    
    // Reset utility classes using modern syntax
    alertBox.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');

    // Toggle styling based on type
    const isError = type === 'error';
    alertBox.classList.add(
        isError ? 'bg-red-100' : 'bg-green-100',
        isError ? 'text-red-700' : 'text-green-700'
    );
}
