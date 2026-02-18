window.addEventListener('scroll',function(){
    let navbar=document.querySelector('.navbar1');
    const fnav = document.querySelector('.F-nav');
    if(this.window.scrollY>20){
        fnav.classList.add('none');
    }else {
        fnav.classList.remove('none')
        // navbar.classList.remove('scrolled');
    }
});
let burger=document.querySelector('.burger')
let nav=document.querySelector('.nav')
let navbarItems=document.querySelector('.navbar-items')

burger.addEventListener('click',()=>{
    navbarItems.classList.toggle('v-class')
    nav.classList.toggle('h-class')

})
function navig(page) {   
    window.location.href = page;
}
function validateForm(event) {
    event.preventDefault(); // Prevent form's default submission behavior

    // Get input values
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // Regular expressions for validation
    const usernameRegex = /^[a-zA-Z_-]+$/; // Allows only letters, underscores (_), and dashes (-)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    // Username validation
    if (!usernameRegex.test(username)) {
        alert("Username should only contain letters, underscores (_), or dashes (-).");
        return false; // Stop function if validation fails
    }

    // Password validation
    if (!passwordRegex.test(password)) {
        alert("Password must be at least 8 characters long, with at least one uppercase letter, " +
              "one lowercase letter, one special character, and one number.");
        return false; // Stop function if validation fails
    }

    // If both validations pass, redirect to index.html
    window.location.href = "index.html";
}
// $(document).ready(function() {  
//     $('#cartModal').modal('show');
//   });
// Select all elements with the class 'address'

document.addEventListener('DOMContentLoaded', function() {
    const profileBtn = document.getElementById('profileBtn');
    const profileOverlay = document.getElementById('profileOverlay');
    const closeProfile = document.getElementById('closeProfile');
    const logoutBtn = document.getElementById('logoutBtn');

    profileBtn.addEventListener('click', () => {
        profileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeProfile.addEventListener('click', () => {
        profileOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    profileOverlay.addEventListener('click', (e) => {
        if (e.target === profileOverlay) {
            profileOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    logoutBtn.addEventListener('click', () => {
        // Add your logout logic here
        window.location.href = 'login.html';
    });
});
