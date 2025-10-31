// Dashboard Logic for Admin Panel
// Ginger & Co.

let contentData = {};
let ticketsData = { tickets: [] };
let currentUser = null;

// Initialize dashboard
async function initDashboard() {
    // Check authentication (from auth.js)
    currentUser = await checkAuth();

    if (!currentUser) {
        return; // checkAuth will redirect to login
    }

    // Display user email
    document.getElementById('userEmail').textContent = currentUser.email;

    // Set up event listeners
    setupEventListeners();

    // Load data
    await loadContent();
    await loadTickets();
}

function setupEventListeners() {
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Tab switching
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Content form submission
    document.getElementById('contentForm').addEventListener('submit', handleContentSave);

    // Tickets management
    document.getElementById('addTicketBtn').addEventListener('click', addNewTicket);
    document.getElementById('saveTicketsBtn').addEventListener('click', handleTicketsSave);
}

function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });

    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    if (tabName === 'content') {
        document.getElementById('contentTab').classList.add('active');
    } else if (tabName === 'tickets') {
        document.getElementById('ticketsTab').classList.add('active');
    }
}

// ===========================
// Content Management
// ===========================

async function loadContent() {
    const token = localStorage.getItem('adminToken');

    try {
        const response = await fetch('/api/get-content', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to load content');
        }

        contentData = await response.json();
        populateContentForm(contentData);
    } catch (error) {
        console.error('Error loading content:', error);
        showError('contentError', 'Failed to load content. Please refresh the page.');
    }
}

function populateContentForm(data) {
    // Helper function to set field value by name
    const setField = (name, value) => {
        const field = document.querySelector(`[name="${name}"]`);
        if (field && value !== undefined) {
            field.value = value;
        }
    };

    // Homepage hero
    setField('homepage.hero.title', data.homepage?.hero?.title);
    setField('homepage.hero.subtitle', data.homepage?.hero?.subtitle);
    setField('homepage.hero.description', data.homepage?.hero?.description);

    // Homepage about
    setField('homepage.about.title', data.homepage?.about?.title);
    setField('homepage.about.description', data.homepage?.about?.description);
    setField('homepage.about.mission', data.homepage?.about?.mission);

    // Contact info
    setField('homepage.contact.email', data.homepage?.contact?.email);
    setField('homepage.contact.eventsEmail', data.homepage?.contact?.eventsEmail);
    setField('homepage.contact.instagram', data.homepage?.contact?.instagram);
    setField('homepage.contact.tiktok', data.homepage?.contact?.tiktok);
    setField('homepage.contact.linkedin', data.homepage?.contact?.linkedin);

    // Events page
    setField('events.hero.title', data.events?.hero?.title);
    setField('events.hero.subtitle', data.events?.hero?.subtitle);
    setField('events.mainEvent.name', data.events?.mainEvent?.name);
    setField('events.mainEvent.date', data.events?.mainEvent?.date);
    setField('events.mainEvent.venue', data.events?.mainEvent?.venue);
    setField('events.mainEvent.time', data.events?.mainEvent?.time);
    setField('events.mainEvent.duration', data.events?.mainEvent?.duration);
    setField('events.mainEvent.format', data.events?.mainEvent?.format);
    setField('events.mainEvent.capacity', data.events?.mainEvent?.capacity);
}

async function handleContentSave(e) {
    e.preventDefault();

    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    const successMsg = document.getElementById('contentSuccess');
    const errorMsg = document.getElementById('contentError');

    // Hide messages
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    // Show loading
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';
    submitBtn.disabled = true;

    try {
        // Build updated content object
        const updatedContent = buildContentObject(form);

        const token = localStorage.getItem('adminToken');
        const response = await fetch('/api/update-content', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(updatedContent),
        });

        if (!response.ok) {
            throw new Error('Failed to save content');
        }

        const data = await response.json();
        contentData = data.content;

        // Show success
        successMsg.style.display = 'block';
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 5000);
    } catch (error) {
        console.error('Error saving content:', error);
        errorMsg.textContent = 'Failed to save content. Please try again.';
        errorMsg.style.display = 'block';
    } finally {
        // Reset button
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        submitBtn.disabled = false;
    }
}

function buildContentObject(form) {
    const formData = new FormData(form);
    const result = { homepage: { hero: {}, about: {}, contact: {} }, events: { hero: {}, mainEvent: {} } };

    formData.forEach((value, key) => {
        const parts = key.split('.');
        let current = result;

        for (let i = 0; i < parts.length - 1; i++) {
            if (!current[parts[i]]) {
                current[parts[i]] = {};
            }
            current = current[parts[i]];
        }

        current[parts[parts.length - 1]] = value;
    });

    return result;
}

// ===========================
// Ticket Management
// ===========================

async function loadTickets() {
    const token = localStorage.getItem('adminToken');

    try {
        const response = await fetch('/api/get-tickets', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (!response.ok) {
            throw new Error('Failed to load tickets');
        }

        ticketsData = await response.json();
        renderTickets();
    } catch (error) {
        console.error('Error loading tickets:', error);
        showError('ticketsError', 'Failed to load tickets. Please refresh the page.');
    }
}

function renderTickets() {
    const ticketsList = document.getElementById('ticketsList');
    ticketsList.innerHTML = '';

    ticketsData.tickets.forEach((ticket, index) => {
        const ticketCard = createTicketCard(ticket, index);
        ticketsList.appendChild(ticketCard);
    });
}

function createTicketCard(ticket, index) {
    const card = document.createElement('div');
    card.className = 'ticket-card';
    card.dataset.index = index;

    const features = ticket.features || [];

    card.innerHTML = `
        <div class="ticket-card-header">
            <h4>Ticket #${index + 1}</h4>
            <button type="button" class="btn-delete" onclick="deleteTicket(${index})">Delete</button>
        </div>

        <div class="form-row">
            <div class="form-group">
                <label>Ticket Name</label>
                <input type="text" value="${ticket.name || ''}" data-field="name">
            </div>
            <div class="form-group">
                <label>Price (EUR)</label>
                <input type="number" value="${ticket.price || ''}" data-field="price">
            </div>
        </div>

        <div class="form-group">
            <label>Description</label>
            <textarea data-field="description" rows="2">${ticket.description || ''}</textarea>
        </div>

        <div class="form-row">
            <div class="form-group">
                <label>Max Quantity</label>
                <input type="number" value="${ticket.maxQuantity || ''}" data-field="maxQuantity">
            </div>
            <div class="form-group">
                <label>Available</label>
                <select data-field="available">
                    <option value="true" ${ticket.available ? 'selected' : ''}>Yes</option>
                    <option value="false" ${!ticket.available ? 'selected' : ''}>No</option>
                </select>
            </div>
        </div>

        <div class="ticket-features">
            <label>Features</label>
            <div class="features-list" data-features="${index}">
                ${features.map((feature, fIndex) => `
                    <div class="feature-item">
                        <input type="text" value="${feature}" placeholder="Feature description">
                        <button type="button" class="btn-remove-feature" onclick="removeFeature(${index}, ${fIndex})">Remove</button>
                    </div>
                `).join('')}
            </div>
            <button type="button" class="btn-secondary btn-add-feature" onclick="addFeature(${index})">+ Add Feature</button>
        </div>
    `;

    return card;
}

function addNewTicket() {
    const newTicket = {
        id: Date.now().toString(),
        name: '',
        price: '',
        currency: 'EUR',
        description: '',
        features: [],
        available: true,
        maxQuantity: 0
    };

    ticketsData.tickets.push(newTicket);
    renderTickets();
}

function deleteTicket(index) {
    if (confirm('Are you sure you want to delete this ticket?')) {
        ticketsData.tickets.splice(index, 1);
        renderTickets();
    }
}

function addFeature(ticketIndex) {
    const featuresList = document.querySelector(`[data-features="${ticketIndex}"]`);
    const featureItem = document.createElement('div');
    featureItem.className = 'feature-item';

    const newFeatureIndex = featuresList.children.length;
    featureItem.innerHTML = `
        <input type="text" value="" placeholder="Feature description">
        <button type="button" class="btn-remove-feature" onclick="removeFeature(${ticketIndex}, ${newFeatureIndex})">Remove</button>
    `;

    featuresList.appendChild(featureItem);
}

function removeFeature(ticketIndex, featureIndex) {
    const featuresList = document.querySelector(`[data-features="${ticketIndex}"]`);
    const featureItems = featuresList.querySelectorAll('.feature-item');

    if (featureItems[featureIndex]) {
        featureItems[featureIndex].remove();
    }
}

async function handleTicketsSave() {
    const submitBtn = document.getElementById('saveTicketsBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    const successMsg = document.getElementById('ticketsSuccess');
    const errorMsg = document.getElementById('ticketsError');

    // Hide messages
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    // Show loading
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-flex';
    submitBtn.disabled = true;

    try {
        // Collect ticket data from form
        const ticketCards = document.querySelectorAll('.ticket-card');
        const updatedTickets = [];

        ticketCards.forEach((card, index) => {
            const ticket = ticketsData.tickets[index] || {};

            // Get basic fields
            ticket.name = card.querySelector('[data-field="name"]').value;
            ticket.price = card.querySelector('[data-field="price"]').value;
            ticket.description = card.querySelector('[data-field="description"]').value;
            ticket.maxQuantity = parseInt(card.querySelector('[data-field="maxQuantity"]').value) || 0;
            ticket.available = card.querySelector('[data-field="available"]').value === 'true';
            ticket.currency = 'EUR';
            ticket.id = ticket.id || Date.now().toString();

            // Get features
            const featureInputs = card.querySelectorAll('.feature-item input');
            ticket.features = Array.from(featureInputs)
                .map(input => input.value.trim())
                .filter(value => value !== '');

            updatedTickets.push(ticket);
        });

        const token = localStorage.getItem('adminToken');
        const response = await fetch('/api/update-tickets', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ tickets: updatedTickets }),
        });

        if (!response.ok) {
            throw new Error('Failed to save tickets');
        }

        const data = await response.json();
        ticketsData = data.tickets;

        // Show success
        successMsg.style.display = 'block';
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 5000);
    } catch (error) {
        console.error('Error saving tickets:', error);
        errorMsg.textContent = 'Failed to save tickets. Please try again.';
        errorMsg.style.display = 'block';
    } finally {
        // Reset button
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
        submitBtn.disabled = false;
    }
}

function showError(elementId, message) {
    const errorEl = document.getElementById(elementId);
    errorEl.textContent = message;
    errorEl.style.display = 'block';
}

// Initialize when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}
