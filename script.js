function makeCollapsible(selector) {
    document.querySelectorAll(selector).forEach(header => {
        const content = header.nextElementSibling;

        // Ensure we have a content element to toggle
        if (!content) {
            return;
        }

        // Store the original display style, but only if it's not 'none'
        const originalDisplay = window.getComputedStyle(content).display;
        const displayStyle = originalDisplay === 'none' ? 'block' : originalDisplay; // Default to block if hidden

        // Initially collapse the content
        content.style.display = 'none';
        header.classList.add('collapsible');
        header.style.cursor = 'pointer';

        // Add an indicator for expansion state
        let indicator = header.querySelector('.indicator');
        if (!indicator) {
            header.innerHTML += ' <span class="indicator">[+]</span>';
            indicator = header.querySelector('.indicator');
        }

        header.addEventListener('click', () => {
            header.classList.toggle('active');

            if (content.style.display === 'none') {
                // If it's hidden, restore its original/default display style
                content.style.display = displayStyle;
                if(indicator) indicator.textContent = ' [-]';
            } else {
                // If it's visible, hide it
                content.style.display = 'none';
                if(indicator) indicator.textContent = ' [+]';
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Target the main semester titles in the core curriculum
    makeCollapsible('#tronc-commun .semester > h3');

    // Target the track titles, which now works due to the HTML structure change
    makeCollapsible('#specialisations .track > h3');

    // Make the semester titles within tracks collapsible as well
    makeCollapsible('.track .semester > h4');

    console.log("Script loaded and interactivity enabled.");
});
