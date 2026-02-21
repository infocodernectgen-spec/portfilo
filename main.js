// main.js

const API_BASE = "http://127.0.0.1:5000/api";

// Placeholder for training data, will be merged with backend data
let trainingData = {
  python: {
    title: "Python & AI",
    description: "Learn Python programming, machine learning, and AI applications in depth.",
    images: [
      "python.jpg","python2.jpg","python3.jpg","python4.jpg","python5.jpg","python6.jpg","python7.jpg",
      "python8.jpg","python9.jpg","python10.jpg"
    ]
  },
  iot: {
    title: "IoT",
    description: "Explore IoT systems, sensors, and real-time data applications.",
    images: [
     "iot1.jpg","iot2.jpg","iot3.jpg"
    ]
  },
  uiux: {
    title: "UI/UX Design",
    description: "Master user experience and interface design for web and mobile apps.",
    images: [
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1586717791821-3f44a563cc4c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800"
    ]
  },
  webdev: {
    title: "Web Development",
    description: "Learn frontend and backend development to build modern websites.",
    images: [
     "1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg","8.jpg","9.jpg"
    ]
  }
};

// Fetch dynamic content from backend
async function fetchBackendData() {
    try {
        // Fetch Posts
        const postRes = await fetch(`${API_BASE}/posts`);
        const posts = await postRes.json();
        console.log("Loaded posts:", posts);

        // Fetch and Render Videos
        renderVideos();
    } catch (error) {
        console.warn("Backend not available, using default data.");
    }
}

async function renderVideos() {
    const container = document.getElementById('video-container');
    if (!container) return;

    try {
        const response = await fetch(`${API_BASE}/videos`);
        const videos = await response.json();

        if (videos && videos.length > 0) {
            container.innerHTML = videos.map(v => `
                <div class="service-card project-card" style="text-align: left;">
                    <div class="video-wrapper" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 15px 15px 0 0;">
                        <iframe 
                            src="${formatVideoUrl(v.url)}" 
                            style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border:0;" 
                            allowfullscreen>
                        </iframe>
                    </div>
                    <div class="card-body">
                        <h3>${v.title}</h3>
                        <p>${v.description || 'Watch the latest technical insights and development updates.'}</p>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error("Error rendering videos:", error);
    }
}

function formatVideoUrl(url) {
    if (url.includes('youtube.com/watch?v=')) {
        return url.replace('watch?v=', 'embed/');
    }
    if (url.includes('youtu.be/')) {
        return url.replace('youtu.be/', 'youtube.com/embed/');
    }
    return url;
}

// Theme Switching Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', savedTheme);
updateToggleIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateToggleIcon(newTheme);
});

function updateToggleIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}



// Interactive Skill Bars on Scroll
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if(rect.top < window.innerHeight && rect.bottom >= 0) {
            bar.style.transform = 'scaleX(1)';
        }
    });
}

// Testimonials Slider Logic
const testimonialTrack = document.querySelector('.testimonial-track');
const dots = document.querySelectorAll('.slider-dots .dot');
let currentSlide = 0;

function updateSlider(index) {
    testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
    currentSlide = index;
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => updateSlider(index));
});

setInterval(() => {
    currentSlide = (currentSlide + 1) % dots.length;
    updateSlider(currentSlide);
}, 5000);

// Developer Terminal Logic
const terminalInput = document.getElementById('terminal-input');
const terminalBody = document.getElementById('terminal-body');

const commands = {
    help: "Available commands: <span class='highlight'>help, skills, roles, contact, about, clear</span>",
    skills: "Technical Arsenal: <span class='highlight'>Python, AI, JavaScript, React.js, UI/UX, Backend & DB</span>",
    roles: "Current Positions: <br>• Web Developer at <span class='highlight'>Bright Lab Solutions</span> <br>• Lead of <span class='highlight'>SkillUp Nepal Community</span>",
    contact: "Contact Info: <br>• Email: <span class='highlight'>sharmaydv9@gmail.com</span> <br>• Phone: <span class='highlight'>+977-9762327835</span>",
    about: "Binod Sharma: Creative Web Developer & Digital Problem Solver with 2+ years of experience.",
    clear: "CLEAR"
};

terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const input = terminalInput.value.toLowerCase().trim();
        terminalInput.value = '';
        
        if (input === '') return;

        // Print command
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class='prompt'>binod@developer:~$</span> <span class='command'>${input}</span>`;
        terminalBody.appendChild(line);

        // Process output
        if (commands[input]) {
            if (commands[input] === "CLEAR") {
                terminalBody.innerHTML = '';
            } else {
                const output = document.createElement('div');
                output.className = 'terminal-line';
                output.innerHTML = commands[input];
                terminalBody.appendChild(output);
            }
        } else {
            const error = document.createElement('div');
            error.className = 'terminal-line';
            error.innerHTML = `Command not found: <span class='highlight'>${input}</span>. Type 'help' for assistance.`;
            terminalBody.appendChild(error);
        }

        // Scroll to bottom
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
});

// Auto-focus terminal if in view
const terminalSection = document.querySelector('.terminal-section');
window.addEventListener('scroll', () => {
    if (terminalSection) {
        const rect = terminalSection.getBoundingClientRect();
        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            terminalInput.focus();
        }
    }
});

window.addEventListener('scroll', animateSkillBars);
document.addEventListener('DOMContentLoaded', () => {
    fetchBackendData();
    animateSkillBars();
    
    // Initialize slider dot click events safely
    if (dots && dots.length > 0) {
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => updateSlider(index));
        });
    }

    // Terminal focus safety
    if (terminalInput) {
        terminalInput.addEventListener('keydown', (e) => {
            // ... (rest of the logic is already inside the listener)
        });
    }
});
