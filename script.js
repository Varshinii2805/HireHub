const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function () {

    const jobInput = document.getElementById("jobSearch").value.toLowerCase();

    const locationInput = document.getElementById("locationSearch").value.toLowerCase();

    const jobCards = document.querySelectorAll(".job-card");

    let found = 0;

    jobCards.forEach(function (card) {

        const jobTitle = card.querySelector("h3").textContent.toLowerCase();

        const location = card.querySelector(".location").textContent.toLowerCase();

        if (jobTitle.includes(jobInput) && location.includes(locationInput)) {

            card.style.display = "block";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    if (found === 0) {
        alert("No jobs found!");
    }

});
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", function () {

    document.getElementById("jobSearch").value = "";
    document.getElementById("locationSearch").value = "";

    const jobCards = document.querySelectorAll(".job-card");

    jobCards.forEach(function (card) {
        card.style.display = "block";
    });

});
// APPLICATION FORM

const applyButtons = document.querySelectorAll(".apply-btn");

const modal = document.getElementById("applicationModal");

const closeModal = document.getElementById("closeModal");

const selectedJob = document.getElementById("selectedJob");

applyButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const jobCard = button.closest(".job-card");

        const jobTitle = jobCard.querySelector("h3").textContent;

        selectedJob.textContent = jobTitle;

        modal.style.display = "flex";

    });

});

// CLOSE FORM

closeModal.addEventListener("click", function() {

    modal.style.display = "none";

});

// SUBMIT APPLICATION

const applicationForm = document.getElementById("applicationForm");

applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const application = {
        name: document.getElementById("applicantName").value,
        email: document.getElementById("applicantEmail").value,
        phone: document.getElementById("applicantPhone").value,
        message: document.getElementById("applicantMessage").value,
        job: selectedJob.textContent
    };

    let applications = JSON.parse(localStorage.getItem("applications")) || [];

    applications.push(application);

    localStorage.setItem("applications", JSON.stringify(applications));

    alert("Application submitted successfully!");

    applicationForm.reset();

    modal.style.display = "none";

});