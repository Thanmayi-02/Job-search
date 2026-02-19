// Sample Jobs Data
const jobs = [
    {
        id: 1,
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        location: "San Francisco",
        type: "Full-time",
        salary: 120000,
        description: "We're looking for an experienced Frontend Developer to join our team and build amazing user experiences.",
        requirements: ["5+ years of React experience", "Strong JavaScript skills", "Experience with TypeScript", "Knowledge of modern CSS"],
        responsibilities: ["Build responsive web applications", "Collaborate with design team", "Write clean, maintainable code", "Mentor junior developers"]
    },
    {
        id: 2,
        title: "Backend Engineer",
        company: "DataFlow Systems",
        location: "Remote",
        type: "Remote",
        salary: 110000,
        description: "Join our backend team to build scalable APIs and microservices for our growing platform.",
        requirements: ["3+ years Node.js experience", "Database design skills", "RESTful API development", "Docker knowledge"],
        responsibilities: ["Design and implement APIs", "Optimize database queries", "Deploy and maintain services", "Write technical documentation"]
    },
    {
        id: 3,
        title: "UX/UI Designer",
        company: "Creative Studio",
        location: "New York",
        type: "Full-time",
        salary: 95000,
        description: "Create beautiful and intuitive user interfaces for web and mobile applications.",
        requirements: ["Portfolio of design work", "Figma proficiency", "User research experience", "Understanding of design systems"],
        responsibilities: ["Design user interfaces", "Conduct user research", "Create prototypes", "Collaborate with developers"]
    },
    {
        id: 4,
        title: "Marketing Intern",
        company: "Growth Marketing Co.",
        location: "London",
        type: "Internship",
        salary: 35000,
        description: "Learn digital marketing strategies and help execute campaigns for our clients.",
        requirements: ["Marketing degree or related field", "Social media knowledge", "Good communication skills", "Analytical mindset"],
        responsibilities: ["Assist with social media", "Create content", "Analyze campaign data", "Support marketing team"]
    },
    {
        id: 5,
        title: "Full Stack Developer",
        company: "StartupHub",
        location: "Berlin",
        type: "Full-time",
        salary: 85000,
        description: "Build end-to-end features for our SaaS platform using modern technologies.",
        requirements: ["React and Node.js experience", "Database knowledge", "Git proficiency", "Problem-solving skills"],
        responsibilities: ["Develop new features", "Fix bugs and issues", "Write tests", "Participate in code reviews"]
    },
    {
        id: 6,
        title: "Data Analyst",
        company: "Analytics Pro",
        location: "Remote",
        type: "Part-time",
        salary: 65000,
        description: "Analyze data and provide insights to help drive business decisions.",
        requirements: ["SQL expertise", "Python or R knowledge", "Data visualization skills", "Statistical analysis"],
        responsibilities: ["Analyze datasets", "Create reports", "Build dashboards", "Present findings"]
    },
    {
        id: 7,
        title: "Product Manager",
        company: "InnovateTech",
        location: "San Francisco",
        type: "Full-time",
        salary: 140000,
        description: "Lead product strategy and work with cross-functional teams to deliver great products.",
        requirements: ["5+ years PM experience", "Technical background", "Agile methodology", "Strong communication"],
        responsibilities: ["Define product roadmap", "Prioritize features", "Work with stakeholders", "Analyze metrics"]
    },
    {
        id: 8,
        title: "DevOps Engineer",
        company: "CloudSystems",
        location: "Remote",
        type: "Remote",
        salary: 115000,
        description: "Manage infrastructure and deployment pipelines for our cloud-based applications.",
        requirements: ["AWS/Azure experience", "CI/CD knowledge", "Kubernetes skills", "Scripting abilities"],
        responsibilities: ["Maintain infrastructure", "Automate deployments", "Monitor systems", "Improve reliability"]
    }
];

// State
let filteredJobs = [...jobs];
let savedJobs = [];
let currentJob = null;

// Load Saved Jobs
function loadSavedJobs() {
    const saved = localStorage.getItem('savedJobs');
    if (saved) {
        savedJobs = JSON.parse(saved);
    }
}

// Save to Local Storage
function saveSavedJobs() {
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
}

// Render Jobs
function renderJobs(jobsToRender, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (jobsToRender.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No jobs found. Try adjusting your filters.</p></div>';
        return;
    }
    
    jobsToRender.forEach(job => {
        const isSaved = savedJobs.some(j => j.id === job.id);
        const card = document.createElement('div');
        card.className = 'job-card';
        card.onclick = () => openJobModal(job);
        
        card.innerHTML = `
            <div class="job-card-header">
                <div>
                    <h3 class="job-title">${job.title}</h3>
                    <p class="company-name">${job.company}</p>
                </div>
                <span class="save-icon" onclick="event.stopPropagation(); toggleSaveFromCard(${job.id})">
                    ${isSaved ? '❤️' : '🤍'}
                </span>
            </div>
            <div class="job-info">
                <span class="info-badge location">📍 ${job.location}</span>
                <span class="info-badge type">💼 ${job.type}</span>
                <span class="info-badge salary">💰 $${(job.salary / 1000).toFixed(0)}k</span>
            </div>
            <p class="job-description">${job.description}</p>
            <button class="btn-view" onclick="event.stopPropagation(); openJobModal(${JSON.stringify(job).replace(/"/g, '&quot;')})">View Details</button>
        `;
        
        container.appendChild(card);
    });
}

// Apply Filters
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const location = document.getElementById('locationFilter').value;
    const type = document.getElementById('typeFilter').value;
    const salary = parseInt(document.getElementById('salaryFilter').value) || 0;
    
    filteredJobs = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm) || 
                            job.description.toLowerCase().includes(searchTerm);
        const matchesLocation = !location || job.location === location;
        const matchesType = !type || job.type === type;
        const matchesSalary = !salary || job.salary >= salary;
        
        return matchesSearch && matchesLocation && matchesType && matchesSalary;
    });
    
    renderJobs(filteredJobs, 'jobsGrid');
}

// Clear Filters
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('locationFilter').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('salaryFilter').value = '';
    filteredJobs = [...jobs];
    renderJobs(filteredJobs, 'jobsGrid');
}

// Open Job Modal
function openJobModal(job) {
    if (typeof job === 'string') {
        job = JSON.parse(job);
    }
    
    currentJob = job;
    const isSaved = savedJobs.some(j => j.id === job.id);
    
    document.getElementById('modalJobTitle').textContent = job.title;
    document.getElementById('modalCompany').textContent = `🏢 ${job.company}`;
    document.getElementById('modalLocation').textContent = `📍 ${job.location}`;
    document.getElementById('modalType').textContent = `💼 ${job.type}`;
    document.getElementById('modalSalary').textContent = `$${job.salary.toLocaleString()} / year`;
    document.getElementById('modalDescription').textContent = job.description;
    
    const reqList = document.getElementById('modalRequirements');
    reqList.innerHTML = '';
    job.requirements.forEach(req => {
        const li = document.createElement('li');
        li.textContent = req;
        reqList.appendChild(li);
    });
    
    const respList = document.getElementById('modalResponsibilities');
    respList.innerHTML = '';
    job.responsibilities.forEach(resp => {
        const li = document.createElement('li');
        li.textContent = resp;
        respList.appendChild(li);
    });
    
    document.getElementById('saveIcon').textContent = isSaved ? '❤️' : '🤍';
    document.getElementById('jobModal').classList.remove('hidden');
}

// Close Job Modal
function closeJobModal() {
    document.getElementById('jobModal').classList.add('hidden');
    currentJob = null;
}

// Toggle Save Job
function toggleSaveJob() {
    if (!currentJob) return;
    
    const index = savedJobs.findIndex(j => j.id === currentJob.id);
    
    if (index > -1) {
        savedJobs.splice(index, 1);
        document.getElementById('saveIcon').textContent = '🤍';
    } else {
        savedJobs.push(currentJob);
        document.getElementById('saveIcon').textContent = '❤️';
    }
    
    saveSavedJobs();
    renderJobs(filteredJobs, 'jobsGrid');
    renderSavedJobs();
}

// Toggle Save from Card
function toggleSaveFromCard(jobId) {
    const job = jobs.find(j => j.id === jobId);
    const index = savedJobs.findIndex(j => j.id === jobId);
    
    if (index > -1) {
        savedJobs.splice(index, 1);
    } else {
        savedJobs.push(job);
    }
    
    saveSavedJobs();
    renderJobs(filteredJobs, 'jobsGrid');
    renderSavedJobs();
}

// Render Saved Jobs
function renderSavedJobs() {
    const container = document.getElementById('savedJobsGrid');
    const emptyState = document.getElementById('emptyState');
    
    if (savedJobs.length === 0) {
        container.innerHTML = '';
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        renderJobs(savedJobs, 'savedJobsGrid');
    }
}

// Show View
function showView(viewName) {
    const views = document.querySelectorAll('.view');
    const navLinks = document.querySelectorAll('.nav-link');
    
    views.forEach(view => view.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));
    
    if (viewName === 'jobs') {
        document.getElementById('jobsView').classList.add('active');
        navLinks[0].classList.add('active');
    } else if (viewName === 'saved') {
        document.getElementById('savedView').classList.add('active');
        navLinks[1].classList.add('active');
        renderSavedJobs();
    }
}

// Close modal on outside click
document.getElementById('jobModal').addEventListener('click', (e) => {
    if (e.target.id === 'jobModal') {
        closeJobModal();
    }
});

// Apply for Job
function applyForJob() {
    if (!currentJob) return;
    
    // Store application
    const applications = JSON.parse(localStorage.getItem('jobApplications') || '[]');
    const alreadyApplied = applications.some(app => app.jobId === currentJob.id);
    
    if (alreadyApplied) {
        alert('You have already applied for this job!');
        return;
    }
    
    applications.push({
        jobId: currentJob.id,
        jobTitle: currentJob.title,
        company: currentJob.company,
        appliedAt: new Date().toISOString()
    });
    
    localStorage.setItem('jobApplications', JSON.stringify(applications));
    
    // Show success message
    alert(`✅ Success!\n\nYou have successfully applied for:\n${currentJob.title} at ${currentJob.company}\n\nGood luck with your application!`);
    
    closeJobModal();
}

// Initialize
loadSavedJobs();
renderJobs(filteredJobs, 'jobsGrid');
