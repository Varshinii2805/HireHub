const applicationsList = document.getElementById("applicationsList");

const applications = JSON.parse(localStorage.getItem("applications")) || [];

const totalApplications = document.getElementById("totalApplications");

totalApplications.textContent = applications.length;

if (applications.length === 0) {

    applicationsList.innerHTML = "<p>No applications received yet.</p>";

} else {

    applications.forEach(function(application) {

        const card = document.createElement("div");

        card.classList.add("application-card");

        card.innerHTML = `
            <h3>${application.name}</h3>
            <p><strong>Job:</strong> ${application.job}</p>
            <p><strong>Email:</strong> ${application.email}</p>
            <p><strong>Phone:</strong> ${application.phone}</p>
            <p><strong>Message:</strong> ${application.message}</p>
            <label><strong>Application Status:</strong></label>
        `;

        // STATUS DROPDOWN

        const statusSelect = document.createElement("select");

        statusSelect.classList.add("status-select");

        const statuses = ["Pending", "Under Review", "Shortlisted", "Rejected"];

        statuses.forEach(function(status) {

            const option = document.createElement("option");

            option.value = status;
            option.textContent = status;

            statusSelect.appendChild(option);

        });

        statusSelect.value = application.status || "Pending";

        statusSelect.addEventListener("change", function() {

            application.status = statusSelect.value;

            localStorage.setItem("applications", JSON.stringify(applications));

        });

        card.appendChild(statusSelect);

        // DELETE BUTTON

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete Application";

        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", function() {

            if (confirm("Are you sure you want to delete this application?")) {

                applications.splice(applications.indexOf(application), 1);

                localStorage.setItem("applications", JSON.stringify(applications));

                card.remove();

                totalApplications.textContent = applications.length;

            }

        });

        card.appendChild(deleteBtn);

        applicationsList.appendChild(card);

    });

}