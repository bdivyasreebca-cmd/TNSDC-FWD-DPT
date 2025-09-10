// Sample projects array
const projects = [
    {
        title: "Portfolio Website",
        description: "A responsive personal portfolio website built using HTML, CSS, and JavaScript.",
        link: "#"
    },
    {
        title: "Todo App",
        description: "A simple todo list application to keep track of daily tasks.",
        link: "#"
    },
    {
        title: "Weather App",
        description: "An app to display current weather using public APIs.",
        link: "#"
    }
];

// Render projects dynamically
const projectList = document.querySelector('.project-list');
projects.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" target="_blank">View Project</a>
    `;
    projectList.appendChild(card);
});

// Simple contact form validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    document.getElementById('formMessage').textContent = 'Thank you for contacting me!';
    this.reset();
});