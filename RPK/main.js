// Load Data
document.getElementById("name").textContent = portfolioData.name;
document.getElementById("tagline").textContent = portfolioData.tagline;
document.getElementById("about").textContent = portfolioData.about;

// Email + College Single Line
document.getElementById("emailCollege").innerHTML =
    `<a href="mailto:${portfolioData.email}">${portfolioData.email}</a> — ${portfolioData.college}`;

// Phone
document.getElementById("phone").innerHTML =
    `<a href="tel:${portfolioData.phone}">${portfolioData.phone}</a>`;

// Skills
const skillsContainer = document.getElementById("skills");
portfolioData.skills.forEach(skill => {
    const div = document.createElement("div");
    div.textContent = skill;
    skillsContainer.appendChild(div);
});

// Smooth Scroll
function scrollToContact() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
}
