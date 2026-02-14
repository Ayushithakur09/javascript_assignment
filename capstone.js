<script>
document.addEventListener("DOMContentLoaded", function () {

    // Inputs
    const titleInput = document.querySelector('input[placeholder="Enter title"]');
    const dateInput = document.querySelector('input[type="date"]');
    const categorySelect = document.querySelector('select');
    const descInput = document.querySelector('textarea');

    // Buttons
    const addEventBtn = document.querySelector('.primary-btn');
    const clearAllBtn = document.querySelector('.top-buttons .secondary-btn:first-child');
    const sampleBtn = document.querySelector('.top-buttons .secondary-btn:last-child');

    // Events container
    const eventsContainer = document.querySelector('.events');

    /* ---------------- ADD EVENT ---------------- */
    addEventBtn.addEventListener('click', () => {
        const title = titleInput.value.trim();
        const date = dateInput.value;
        const category = categorySelect.value;
        const desc = descInput.value.trim();

        if (!title || !date) {
            alert("Event title and date are required");
            return;
        }

        addEvent(title, date, category, desc);

        // Reset form
        titleInput.value = "";
        dateInput.value = "";
        descInput.value = "";
    });

    /* ---------------- DELETE EVENT (Delegation) ---------------- */
    eventsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete')) {
            e.target.closest('.event-box').remove();
        }
    });

    /* ---------------- CLEAR ALL ---------------- */
    clearAllBtn.addEventListener('click', () => {
        if (eventsContainer.children.length === 0) {
            alert("No events to clear");
            return;
        }

        if (confirm("Are you sure you want to clear all events?")) {
            eventsContainer.innerHTML = "";
        }
    });

    /* ---------------- SAMPLE EVENTS ---------------- */
    sampleBtn.addEventListener('click', () => {
        const sampleEvents = [
            {
                title: "Team Meeting",
                date: "2026-01-20",
                category: "Meeting",
                desc: "Weekly sync-up"
            },
            {
                title: "Tech Conference",
                date: "2026-02-05",
                category: "Conference",
                desc: "Industry trends & talks"
            },
            {
                title: "Personal Reminder",
                date: "2026-01-28",
                category: "Personal",
                desc: "Doctor appointment"
            }
        ];

        sampleEvents.forEach(ev => {
            addEvent(ev.title, ev.date, ev.category, ev.desc);
        });
    });

    /* ---------------- CREATE EVENT BOX ---------------- */
    function addEvent(title, date, category, desc) {
        const eventBox = document.createElement('div');
        eventBox.className = 'event-box';

        eventBox.innerHTML = `
            <div class="event-header">
                <h3>${title}</h3>
                <span class="delete">✖</span>
            </div>
            <p class="date">📅 ${date}</p>
            <span class="tag">${category}</span>
            <p class="desc">${desc || "No description"}</p>
        `;

        // Keeps horizontal flow as defined in CSS
        eventsContainer.appendChild(eventBox);
    }

});
</script>
