const timerDisplay = document.getElementById('timer-display');
const transactions = [
    { id: "t1", type: "debit", amount: 150 },
    { id: "t2", type: "credit", amount: 200 },
    { id: "t3", type: "debit", amount: 50 },
    { id: "t4", type: "credit", amount: 300 },
];

let countdownInterval;
let currentTime = 10;

function performTransactionAnalysis() {
    console.log("=== TRANSACTION ANALYSIS ===");
    console.log("Original transactions:", transactions);

    const creditTransactions = transactions.filter(transaction => transaction.type === 'credit');
    console.log("Credit transactions:", creditTransactions);

    const allAmounts = transactions.map(transaction => transaction.amount);
    console.log("All amounts:", allAmounts);

    const totalDebitAmount = transactions
        .filter(transaction => transaction.type === 'debit')
        .reduce((total, transaction) => total + transaction.amount, 0);
    console.log("Total debit amount:", totalDebitAmount);

}

function showWelcomeMessage() {
    setTimeout(() => {
        alert("Welcome to your dashboard!");
    }, 3000);
}

function startCountdown() {


    if (countdownInterval) {
        clearInterval(countdownInterval);
    }

    countdownInterval = setInterval(() => {
        currentTime--;
        
        if (currentTime > 0) {
            timerDisplay.textContent = currentTime;
        } else {
            timerDisplay.textContent = "Done!";
            clearInterval(countdownInterval);
        }
    }, 1000);
}

function resetTimer() {

    // Clear interval and reset values
    clearInterval(countdownInterval);
    currentTime = 10;
    timerDisplay.textContent = currentTime;
    
}

// 4. Theme Management with Cookies
function setTheme(themeName) {
    if (themeName === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
}

function saveThemePreference(themeName) {
    // Set cookie with theme preference
    document.cookie = `theme=${themeName}; path=/; max-age=${30 * 24 * 60 * 60}`; // 30 days
    console.log(`Theme preference saved: ${themeName}`);
}

function loadThemePreference() {
    // Read cookies and find theme preference
    const cookies = document.cookie.split(';');
    
    for (let cookie of cookies) {
        const [name, value] = cookie.trim().split('=');
        if (name === 'theme') {
            console.log(`Loading saved theme: ${value}`);
            setTheme(value);
            return;
        }
    }
    
    // Default to light theme if no preference found
    setTheme('light');
}

// Event Listeners and Initialization
document.addEventListener('DOMContentLoaded', function() {
    // Load theme preference on page load
    loadThemePreference();

    // Perform transaction analysis
    performTransactionAnalysis();

    // Show welcome message after 3 seconds
    showWelcomeMessage();

    // Timer button event listeners
    document.getElementById('start-timer-btn').addEventListener('click', startCountdown);
    document.getElementById('reset-timer-btn').addEventListener('click', resetTimer);

    // Theme button event listeners
    document.getElementById('dark-mode-btn').addEventListener('click', () => {
        setTheme('dark');
        saveThemePreference('dark');
    });

    document.getElementById('light-mode-btn').addEventListener('click', () => {
        setTheme('light');
        saveThemePreference('light');
    });
});

// Additional helper function to demonstrate cookie management
function clearThemePreference() {
    document.cookie = "theme=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    console.log("Theme preference cleared");
    setTheme('light'); // Reset to default
}

// Expose some functions globally for testing
window.clearThemePreference = clearThemePreference;
window.performTransactionAnalysis = performTransactionAnalysis;