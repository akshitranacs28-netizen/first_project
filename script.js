document.addEventListener('DOMContentLoaded', () => {
    // DOM Element selections
    const clockDisplay = document.getElementById('clock-display');
    const ampmDisplay = document.getElementById('ampm-display');
    const dateDisplay = document.getElementById('date-display');
    const timezoneDisplay = document.getElementById('timezone-display');
    const greetBtn = document.getElementById('greet-btn');
    const greetingContainer = document.getElementById('greeting-container');
    const greetingText = document.getElementById('greeting-text');

    // Greeting state
    const greetingMessage = "hello !! i am akshit";
    let typingTimer = null;
    let isGreetingVisible = false;

    // Initialize and run Clock updates
    function updateClock() {
        const now = new Date();

        // 1. Time extraction & padding
        let hours = now.getHours();
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        
        // 12-hour clock format conversion
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12; // The hour '0' should be '12'
        const paddedHours = String(hours).padStart(2, '0');

        // Render time
        clockDisplay.textContent = `${paddedHours}:${minutes}:${seconds}`;
        ampmDisplay.textContent = ampm;

        // 2. Date formatting (e.g. Sunday, May 31, 2026)
        const dateOptions = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        dateDisplay.textContent = now.toLocaleDateString(undefined, dateOptions);

        // 3. Timezone formatting
        const timezoneName = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const tzOffsetMin = -now.getTimezoneOffset();
        const tzOffsetHrs = Math.floor(Math.abs(tzOffsetMin) / 60);
        const tzOffsetRemainingMin = Math.abs(tzOffsetMin) % 60;
        const sign = tzOffsetMin >= 0 ? '+' : '-';
        const formattedOffset = `GMT${sign}${String(tzOffsetHrs).padStart(2, '0')}:${String(tzOffsetRemainingMin).padStart(2, '0')}`;
        
        // Human-friendly representation of timezone
        timezoneDisplay.textContent = `${timezoneName} (${formattedOffset})`;
    }

    // Run clock updates immediately, then poll every second
    updateClock();
    setInterval(updateClock, 1000);

    // Typewriter effect function for showing greeting
    function typeGreeting(message) {
        // Clear any ongoing typing effect
        if (typingTimer) {
            clearInterval(typingTimer);
        }

        greetingText.textContent = "";
        let index = 0;

        typingTimer = setInterval(() => {
            if (index < message.length) {
                greetingText.textContent += message.charAt(index);
                index++;
            } else {
                clearInterval(typingTimer);
                typingTimer = null;
            }
        }, 60); // 60ms delay per character
    }

    // Toggle greeting display on button click
    greetBtn.addEventListener('click', () => {
        if (!isGreetingVisible) {
            // Reveal and run typing effect
            greetingContainer.classList.remove('hidden');
            typeGreeting(greetingMessage);
            isGreetingVisible = true;
            
            // Adjust button content
            greetBtn.querySelector('.btn-content').innerHTML = `
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
                Hide Greeting
            `;
        } else {
            // Hide the greeting panel
            greetingContainer.classList.add('hidden');
            isGreetingVisible = false;
            
            // Revert button content
            greetBtn.querySelector('.btn-content').innerHTML = `
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
                Say Hello
            `;
            
            // Clear message text after fade-out transition finishes
            setTimeout(() => {
                if (!isGreetingVisible) {
                    greetingText.textContent = "";
                }
            }, 400); // matches the 0.4s transition in css
        }
    });
});
