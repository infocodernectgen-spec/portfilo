// admin.js

const API_BASE = "http://127.0.0.1:5000/api";

// Helper to show file name in UI
function showName(input, targetId) {
    const file = input.files[0];
    document.getElementById(targetId).innerText = file ? file.name : "No file selected";
}

// Fetch dashboard stats
async function updateDashboard() {
    try {
        const response = await fetch(`${API_BASE}/dashboard/stats`);
        const stats = await response.json();
        
        document.getElementById('cPosts').innerText = stats.posts;
        document.getElementById('cVideos').innerText = stats.videos;
        document.getElementById('cEvents').innerText = stats.events;
        document.getElementById('cUpcoming').innerText = stats.upcoming;
        document.getElementById('cTraining').innerText = stats.training;
        document.getElementById('cWork').innerText = stats.work;
    } catch (error) {
        console.error("Error updating dashboard:", error);
    }
}

// Generic add function
async function addItem(category, data, listId) {
    try {
        const response = await fetch(`${API_BASE}/${category}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            alert(`${category.charAt(0).toUpperCase() + category.slice(1)} added successfully!`);
            updateDashboard();
            loadList(category, listId);
        } else {
            alert(`Failed to add ${category}`);
        }
    } catch (error) {
        console.error(`Error adding ${category}:`, error);
    }
}

// Generic list loader
async function loadList(category, listId) {
    const container = document.getElementById(listId);
    if (!container) return;
    
    try {
        const response = await fetch(`${API_BASE}/${category}`);
        const items = await response.json();
        
        container.innerHTML = items.map(item => `
            <div class="item">
                <div class="item-info">
                    <strong>${item.title}</strong>
                    <p>${item.description || item.content || ''}</p>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error(`Error loading ${category}:`, error);
    }
}

// Specific wrappers
function addPost() {
    const title = document.getElementById('postTitle').value;
    const content = document.getElementById('postContent').value;
    if (title && content) addItem('posts', { title, content }, 'postList');
}

function addVideo() {
    const title = document.getElementById('videoTitle').value;
    const url = document.getElementById('videoUrl').value;
    const description = document.getElementById('videoDesc').value;
    if (title && url) addItem('videos', { title, url, description }, 'videoList');
}

function addEvent() {
    const title = document.getElementById('eventTitle').value;
    const description = document.getElementById('eventDesc').value;
    const date = document.getElementById('eventDate').value;
    if (title) addItem('events', { title, description, date }, 'eventList');
}

function addUpcoming() {
    const title = document.getElementById('upTitle').value;
    const description = document.getElementById('upDesc').value;
    const date = document.getElementById('upDate').value;
    if (title) addItem('events', { title, description, date }, 'upList');
}

function addTraining() {
    const title = document.getElementById('trainTitle').value;
    const description = document.getElementById('trainDesc').value;
    if (title) addItem('training', { title, description }, 'trainList');
}

function addWork() {
    const title = document.getElementById('workTitle').value;
    const description = document.getElementById('workDesc').value;
    if (title) addItem('work', { title, description }, 'workList');
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();
    loadList('posts', 'postList');
    loadList('videos', 'videoList');
    loadList('events', 'eventList');
    loadList('training', 'trainList');
    loadList('work', 'workList');
});
