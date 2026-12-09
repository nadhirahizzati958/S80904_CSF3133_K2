// Side Navigation
function openNav() {
    document.getElementById("sideNav").style.width = "260px";
}

function closeNav() {
    document.getElementById("sideNav").style.width = "0";
}

// Automatic Slideshow
const slides = [
    {
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200",
        title: "Green Forest",
        description: "Experience the peaceful beauty of nature."
    },
    {
        image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1200",
        title: "Beautiful Waterfalls",
        description: "Enjoy the refreshing beauty of flowing water."
    },
    {
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
        title: "Majestic Mountains",
        description: "Discover amazing views from the mountains."
    },
    {
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
        title: "Tropical Beaches",
        description: "Relax and appreciate the beauty of the ocean."
    }
];

let currentSlide = 0;

function showSlide(index) {
    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    document.getElementById("slideImage").src =
        slides[currentSlide].image;

    document.getElementById("slideTitle").textContent =
        slides[currentSlide].title;

    document.getElementById("slideDescription").textContent =
        slides[currentSlide].description;
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

// Change slide automatically every 4 seconds
setInterval(function() {
    showSlide(currentSlide + 1);
}, 4000);

// Collapsible Section
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const faqItem = this.parentElement;
        faqItem.classList.toggle("active");

        const symbol = this.querySelector("span");

        if (faqItem.classList.contains("active")) {
            symbol.textContent = "−";
        } else {
            symbol.textContent = "+";
        }
    });
});

// Sign Up Form
document.getElementById("signupForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Welcome, " + name + "! Thank you for joining Explore Nature.");

    this.reset();
});