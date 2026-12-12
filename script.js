document.addEventListener("DOMContentLoaded", function() {
    // --- Search Bar Interactivity ---
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = this.querySelector('input').value;
            if (query.trim() !== "") {
                alert(`Searching for: "${query}"`);
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", function() {
    // --- Search Bar Interactivity ---
    const searchForm = document.querySelector('.search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const query = this.querySelector('input').value;
            if (query.trim() !== "") {
                alert(`Searching for: "${query}"`);
            }
        });
    }
});

// --- Preloader Interactivity ---
// We use 'load' instead of 'DOMContentLoaded' so it waits for images to load
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        // Add the hide class to trigger the CSS fade out
        preloader.classList.add('hide');
        
        // Completely remove the element from the DOM after the 0.5s transition finishes
        setTimeout(() => {
            preloader.remove();
        }, 500); 
    }
});