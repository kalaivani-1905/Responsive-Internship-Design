

const internships = [
    {
        title: "Frontend Developer Intern",
        company: "Tech Solutions",
        domain: "Full Stack Development",
        location: "Chennai",
        mode: "Remote",
        duration: "3 Months",
        stipend: "₹10,000/month"
    },
    {
        title: "Backend Developer Intern",
        company: "Code World",
        domain: "Full Stack Development",
        location: "Coimbatore",
        mode: "Hybrid",
        duration: "6 Months",
        stipend: "₹12,000/month"
    },
    {
        title: "Data Analyst Intern",
        company: "Data Minds",
        domain: "Data Analytics",
        location: "Bangalore",
        mode: "Remote",
        duration: "3 Months",
        stipend: "₹8,000/month"
    },
    {
        title: "UI/UX Designer Intern",
        company: "Creative Studio",
        domain: "UI/UX",
        location: "Chennai",
        mode: "On-site",
        duration: "2 Months",
        stipend: "₹7,000/month"
    },
    {
        title: "Cyber Security Intern",
        company: "Secure Tech",
        domain: "Cyber Security",
        location: "Bangalore",
        mode: "Hybrid",
        duration: "4 Months",
        stipend: "₹10,000/month"
    },
    {
        title: "Full Stack Developer Intern",
        company: "Web Solutions",
        domain: "Full Stack Development",
        location: "Coimbatore",
        mode: "Remote",
        duration: "3 Months",
        stipend: "₹9,000/month"
    }
];

const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("search");
const domainFilter = document.getElementById("domain");
const workModeFilter = document.getElementById("workMode");
const status = document.getElementById("status");

// Display internship cards
function displayInternships(data) {

    internshipList.innerHTML = "";

    if (data.length === 0) {
        internshipList.innerHTML =
            '<p class="empty">No internships found. Try another search!</p>';
        status.textContent = "0 internships found.";
        return;
    }

    status.textContent = `${data.length} internships found.`;

    data.forEach(internship => {

        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = internship.title;

        const company = document.createElement("p");
        company.textContent = "Company: " + internship.company;

        const location = document.createElement("p");
        location.textContent = "Location: " + internship.location;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + internship.duration;

        const stipend = document.createElement("p");
        stipend.textContent = "Stipend: " + internship.stipend;

        const mode = document.createElement("p");
        mode.textContent = "Work Mode: " + internship.mode;

        const domain = document.createElement("span");
        domain.className = "domain";
        domain.textContent = internship.domain;

        const apply = document.createElement("a");
        apply.className = "apply-btn";
        apply.href = "mailto:careers@example.com?subject=" +
            encodeURIComponent("Application for " + internship.title);
        apply.textContent = "Apply Now";

        card.append(
            title,
            company,
            location,
            duration,
            stipend,
            mode,
            domain,
            apply
        );

        internshipList.appendChild(card);
    });
}

// Search and filter internships
function filterInternships() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedDomain = domainFilter.value;
    const selectedMode = workModeFilter.value;

    const filteredData = internships.filter(internship => {

        const matchesSearch =
            internship.title.toLowerCase().includes(searchValue) ||
            internship.company.toLowerCase().includes(searchValue);

        const matchesDomain =
            selectedDomain === "all" ||
            internship.domain === selectedDomain;

        const matchesMode =
            selectedMode === "all" ||
            internship.mode === selectedMode;

        return matchesSearch && matchesDomain && matchesMode;
    });

    displayInternships(filteredData);
}

// Event listeners
searchInput.addEventListener("input", filterInternships);
domainFilter.addEventListener("change", filterInternships);
workModeFilter.addEventListener("change", filterInternships);

// Initial display
displayInternships(internships);
