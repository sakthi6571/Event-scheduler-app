const form = document.getElementById('event-form');
const titleInput = document.getElementById('title');
const dateInput = document.getElementById('date');
const timeInput = document.getElementById('time');
const eventList = document.getElementById('event-list');

// Load saved events from localStorage when page loads
document.addEventListener('DOMContentLoaded', loadEvents);

// Handle form submit
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const date = dateInput.value;
  const time = timeInput.value;

  if (!title || !date || !time) return;

  const event = {
    id: Date.now(),
    title,
    datetime: `${date} ${time}`,
  };

  saveEvent(event);
  addEventToDOM(event);
  form.reset();
});

// Save event to localStorage
function saveEvent(event) {
  const events = JSON.parse(localStorage.getItem('events')) || [];
  events.push(event);
  localStorage.setItem('events', JSON.stringify(events));
}

// Load events from localStorage and display
function loadEvents() {
  const events = JSON.parse(localStorage.getItem('events')) || [];
  events.forEach(addEventToDOM);
}

// Add a single event to the DOM list
function addEventToDOM(event) {
  const li = document.createElement('li');

  // Format date/time nicely
  const eventDate = new Date(event.datetime);
  const options = { 
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit' 
  };
  const formattedDate = eventDate.toLocaleDateString(undefined, options);

  li.innerHTML = `
    <span><strong>${event.title}</strong> — ${formattedDate}</span>
    <button class="delete-btn" onclick="deleteEvent(${event.id}, this)">Delete</button>
  `;
  eventList.appendChild(li);
}

// Delete event from localStorage and DOM
function deleteEvent(id, btn) {
  let events = JSON.parse(localStorage.getItem('events')) || [];
  events = events.filter((event) => event.id !== id);
  localStorage.setItem('events', JSON.stringify(events));
  btn.parentElement.remove();
}
