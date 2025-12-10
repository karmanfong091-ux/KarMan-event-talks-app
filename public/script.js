document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule-container');
    const searchBar = document.getElementById('search-bar');
    let talks = [];

    fetch('talks.json')
        .then(response => response.json())
        .then(data => {
            talks = data;
            renderSchedule(talks);
        });

    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredTalks = talks.filter(talk => {
            return talk.category.some(category => category.toLowerCase().includes(searchTerm));
        });
        renderSchedule(filteredTalks);
    });

    function renderSchedule(talksToRender) {
        scheduleContainer.innerHTML = '';
        let currentTime = new Date();
        currentTime.setHours(10, 0, 0, 0);

        talksToRender.forEach((talk, index) => {
            if (index === 3) {
                const breakElement = document.createElement('div');
                breakElement.classList.add('break');
                breakElement.innerHTML = `<h3>Lunch Break</h3><p>${formatTime(currentTime)} - ${formatTime(new Date(currentTime.getTime() + 60 * 60 * 1000))}</p>`;
                scheduleContainer.appendChild(breakElement);
                currentTime.setMinutes(currentTime.getMinutes() + 60);
            }

            const talkElement = document.createElement('div');
            talkElement.classList.add('talk');

            const talkTime = new Date(currentTime);
            const endTime = new Date(talkTime.getTime() + talk.duration * 60 * 1000);

            talkElement.innerHTML = `
                <div class="time">${formatTime(talkTime)} - ${formatTime(endTime)}</div>
                <h2>${talk.title}</h2>
                <div class="speakers">By: ${talk.speakers.join(', ')}</div>
                <p>${talk.description}</p>
                <div class="categories">
                    ${talk.category.map(cat => `<span class="category">${cat}</span>`).join('')}
                </div>
            `;
            scheduleContainer.appendChild(talkElement);

            currentTime = new Date(endTime.getTime() + 10 * 60 * 1000);
        });
    }

    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
});
