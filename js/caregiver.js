
import { supabase } from "./config/supabase-config.js";

document.addEventListener("DOMContentLoaded", async () => {

    const patientContainer = document.getElementById("patientList");
    const patientDetailsSection = document.getElementById("patientDetailsSection");
    const patientDetails = document.getElementById("patientDetails");
    const patientsSection = document.querySelector(".patients-section");
    const backButton = document.getElementById("backToPatients");
    const logoutButton = document.getElementById("logoutButton");

    // GET LOGGED-IN CAREGIVER
    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        window.location.href = "index.html";
        return;
    }

    // LOGOUT
    logoutButton.addEventListener("click", async () => {
        await supabase.auth.signOut();
        window.location.href = "index.html";
    });

    // FETCH CONNECTED PATIENTS
    const { data: connections, error: connectionError } = await supabase
        .from("caregiver_connections")
        .select("patient_id")
        .eq("caregiver_id", user.id);

    if (connectionError) {
        console.error(connectionError);
        patientContainer.textContent = "Unable to load patients.";
        return;
    }

    if (!connections || connections.length === 0) {
        patientContainer.textContent = "No patients connected yet.";
        return;
    }

    patientContainer.innerHTML = "";

    // DISPLAY PATIENT CARDS
    for (const connection of connections) {

        const { data: patient, error: patientError } = await supabase
            .from("profiles")
            .select("id, full_name, role")
            .eq("id", connection.patient_id)
            .eq("role", "patient")
            .maybeSingle();

        if (patientError || !patient) {
            console.error("Patient error:", patientError);
            continue;
        }

        const card = document.createElement("div");
        card.className = "patient-card";

        const name = document.createElement("h3");
        name.textContent = patient.full_name || "Patient";

        const info = document.createElement("p");
        info.textContent = "Connected patient";

        const viewButton = document.createElement("button");
        viewButton.textContent = "View Patient Details";

        viewButton.addEventListener("click", async () => {

            patientsSection.hidden = true;
            patientDetailsSection.hidden = false;

            patientDetails.innerHTML = "<p>Loading patient details...</p>";

            // PATIENT INFORMATION
            const patientName = document.createElement("h3");
            patientName.textContent = patient.full_name || "Patient";

            const patientStatus = document.createElement("p");
            patientStatus.textContent = "Connected to your caregiver account.";

            patientDetails.innerHTML = "";
            patientDetails.appendChild(patientName);
            patientDetails.appendChild(patientStatus);

            // =====================================
            // PATIENT REMINDERS
            // =====================================

            const remindersHeading = document.createElement("h3");
            remindersHeading.textContent = "Patient Reminders";
            patientDetails.appendChild(remindersHeading);

            const reminderContainer = document.createElement("div");
            reminderContainer.innerHTML = "<p>Loading reminders...</p>";
            patientDetails.appendChild(reminderContainer);

            const { data: reminders, error: reminderError } = await supabase
                .from("reminders")
                .select("id, title, description, reminder_time, is_completed")
                .eq("user_id", patient.id)
                .order("reminder_time", { ascending: true });

            if (reminderError) {
                console.error("Reminder error:", reminderError);
                reminderContainer.textContent = "Unable to load reminders.";
            }

            else if (!reminders || reminders.length === 0) {
                reminderContainer.textContent = "No reminders created yet.";
            }

            else {
                reminderContainer.innerHTML = "";

                reminders.forEach((reminder) => {

                    const reminderCard = document.createElement("div");
                    reminderCard.className = "reminder-card";

                    const title = document.createElement("h4");
                    title.textContent = reminder.title;

                    const description = document.createElement("p");
                    description.textContent = reminder.description || "No description";

                    const date = document.createElement("p");
                    date.textContent =
                        "Scheduled: " +
                        new Date(reminder.reminder_time).toLocaleString();

                    const status = document.createElement("p");
                    status.textContent = reminder.is_completed
                        ? "Status: Completed"
                        : "Status: Pending";

                    reminderCard.appendChild(title);
                    reminderCard.appendChild(description);
                    reminderCard.appendChild(date);
                    reminderCard.appendChild(status);

                    reminderContainer.appendChild(reminderCard);

                });
            }

            // =====================================
            // PATIENT JOURNAL
            // =====================================

            // =====================================
// PATIENT JOURNAL
// =====================================

const journalHeading = document.createElement("h3");
journalHeading.textContent = "Patient Journal";
patientDetails.appendChild(journalHeading);

const journalContainer = document.createElement("div");
journalContainer.innerHTML = "<p>Loading journal entries...</p>";
patientDetails.appendChild(journalContainer);

const { data: entries, error: journalError } = await supabase
    .from("journal_entries")
    .select("id, title, content, created_at")
    .eq("user_id", patient.id)
    .order("created_at", { ascending: false });

if (journalError) {
    console.error("Journal error:", journalError);
    journalContainer.textContent = "Unable to load journal entries.";
}

else if (!entries || entries.length === 0) {
    journalContainer.textContent = "No journal entries yet.";
}

else {
    journalContainer.innerHTML = "";

    entries.forEach((entry) => {

        const journalCard = document.createElement("div");
        journalCard.className = "journal-card";

        const title = document.createElement("h4");
        title.textContent = entry.title || "Untitled Entry";

        const content = document.createElement("p");
        content.textContent = entry.content || "No content";

        const date = document.createElement("p");
        date.textContent =
            "Created: " +
            new Date(entry.created_at).toLocaleString();

        journalCard.appendChild(title);
        journalCard.appendChild(content);
        journalCard.appendChild(date);

        journalContainer.appendChild(journalCard);

    });
}

            // DISPLAY JOURNAL ENTRIES
            entries.forEach((entry) => {

                const journalCard = document.createElement("div");
                journalCard.className = "journal-card";

                const title = document.createElement("h4");
                title.textContent = entry.title || "Untitled Entry";

                const content = document.createElement("p");
                content.textContent = entry.content || "No content";

                const date = document.createElement("p");
                date.textContent =
                    "Created: " +
                    new Date(entry.created_at).toLocaleString();

                journalCard.appendChild(title);
                journalCard.appendChild(content);
                journalCard.appendChild(date);

                journalContainer.appendChild(journalCard);

            });

        });

        card.appendChild(name);
        card.appendChild(info);
        card.appendChild(viewButton);

        patientContainer.appendChild(card);
    }

    // BACK TO PATIENT LIST
    backButton.addEventListener("click", () => {
        patientDetailsSection.hidden = true;
        patientsSection.hidden = false;
    });

});
