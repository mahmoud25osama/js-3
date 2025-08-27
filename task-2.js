const button = document.getElementById('get-user-btn');
const profileCard = document.getElementById('profile-card');

function displayUser(userObject) {
    
    profileCard.innerHTML = '';
    
    for (let key in userObject) {
        if (typeof userObject[key] === 'object' && userObject[key] !== null) {
            continue;
        }
        profileCard.innerHTML += `
        <p><strong>${key}:</strong> ${userObject[key]}</p>
        `;
    }
}

function getRandomUser() {
    
    const randomId = Math.floor(Math.random() * 10) + 1;
    
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `https://jsonplaceholder.typicode.com/users/${randomId}`, true);
    
    xhr.onload = function() {
        
        if (xhr.status === 200 && xhr.status < 300) {
            try {
                const userObject = JSON.parse(xhr.responseText);
                sessionStorage.setItem('currentUser', JSON.stringify(userObject));
                displayUser(userObject);
                
            } catch (error) {
                profileCard.innerHTML = '<div class="error">Error parsing user data</div>';
            }
        } else {
            profileCard.innerHTML = '<div class="error">Failed to fetch user data. Please try again.</div>';
        }
    };
    
    xhr.send();
}

function checkCachedUser() {
    const cachedUser = sessionStorage.getItem('currentUser');
    
    if (cachedUser) {
        try {
            const userObject = JSON.parse(cachedUser);
            displayUser(userObject);
        } catch (error) {
            sessionStorage.removeItem('currentUser');
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    checkCachedUser();
    button.addEventListener('click', getRandomUser);
});