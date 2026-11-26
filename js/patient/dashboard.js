
import { supabase } from "../config/supabase-config.js";

document.addEventListener("DOMContentLoaded", async () => {

    // =====================================
    // HTML ELEMENTS
    // =====================================

    const patientName = document.getElementById("patientName");
    const greeting = document.getElementById("greeting");
    const currentDate = document.getElementById("currentDate");
    const dailyMessage = document.getElementById("dailyMessage");
    const logoutButton = document.getElementById("logoutButton");

    const dashboardHome = document.getElementById("dashboardHome");

    const companionSection = document.getElementById("companionSection");
    const gamesSection = document.getElementById("gamesSection");
    const routineSection = document.getElementById("routineSection");
    const journalSection = document.getElementById("journalSection");

    // SKINCARE

    const skincareSection = document.getElementById("skincareSection");
    const skincareTasks = document.querySelectorAll(".skincare-task");
    const skincareProgress = document.getElementById("skincareProgress");
    const skincareProgressBar = document.getElementById("skincareProgressBar");
    const resetSkincareButton = document.getElementById("resetSkincareButton");

    const allFeatureSections = [
        companionSection,
        gamesSection,
        routineSection,
        journalSection,
        skincareSection
    ].filter(Boolean);

    // REMINDERS

    const reminderForm = document.getElementById("reminderForm");
    const reminderTitle = document.getElementById("reminderTitle");
    const reminderDescription = document.getElementById("reminderDescription");
    const reminderTime = document.getElementById("reminderTime");
    const reminderList = document.getElementById("reminderList");
    const reminderMessage = document.getElementById("reminderMessage");
    const addReminderButton = document.getElementById("addReminderButton");

    // CAREGIVER CONNECTION

    const caregiverConnectionForm =
        document.getElementById("caregiverConnectionForm");

    const caregiverIdInput =
        document.getElementById("caregiverId");

    const connectCaregiverButton =
        document.getElementById("connectCaregiverButton");

    const caregiverConnectionMessage =
        document.getElementById("caregiverConnectionMessage");

    const caregiverConnectionStatus =
        document.getElementById("caregiverConnectionStatus");

    // JOURNAL

    const journalForm = document.getElementById("journalForm");
    const journalTitle = document.getElementById("journalTitle");
    const journalContent = document.getElementById("journalContent");
    const journalList = document.getElementById("journalList");
    const journalMessage = document.getElementById("journalMessage");
    const saveJournalButton = document.getElementById("saveJournalButton");
    const closeJournalButton = document.getElementById("closeJournalButton");

    // CHAT

    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");
    const startVoiceButton = document.getElementById("startVoiceButton");
    const stopSpeechButton = document.getElementById("stopSpeechButton");
    const voiceMessage = document.getElementById("voiceMessage");

    // MEMORY GAMES

    const gamesMenu = document.getElementById("gamesMenu");

    const pairsGame = document.getElementById("pairsGame");
    const pairsGrid = document.getElementById("pairsGrid");
    const pairsMessage = document.getElementById("pairsMessage");
    const pairsScore = document.getElementById("pairsScore");
    const restartPairsButton = document.getElementById("restartPairsButton");

    const sequenceGame = document.getElementById("sequenceGame");
    const sequenceDisplay = document.getElementById("sequenceDisplay");
    const sequenceMessage = document.getElementById("sequenceMessage");
    const sequenceScore = document.getElementById("sequenceScore");
    const startSequenceButton = document.getElementById("startSequenceButton");
    const sequenceAnswerArea = document.getElementById("sequenceAnswerArea");
    const sequenceInput = document.getElementById("sequenceInput");
    const checkSequenceButton = document.getElementById("checkSequenceButton");

    const objectsGame = document.getElementById("objectsGame");
    const objectEmoji = document.getElementById("objectEmoji");
    const objectPrompt = document.getElementById("objectPrompt");
    const objectOptions = document.getElementById("objectOptions");
    const objectMessage = document.getElementById("objectMessage");
    const objectScore = document.getElementById("objectScore");
    const nextObjectButton = document.getElementById("nextObjectButton");

    // =====================================
    // CHECK LOGIN SESSION
    // =====================================

    const {
        data: { session },
        error: sessionError
    } = await supabase.auth.getSession();

    if (sessionError || !session) {
        window.location.replace("index.html");
        return;
    }

    const userId = session.user.id;

    // =====================================
    // FETCH PATIENT PROFILE
    // =====================================

    const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", userId)
        .single();

    if (profileError || !profile || profile.role !== "patient") {

        console.error("Profile error:", profileError);

        await supabase.auth.signOut();

        window.location.replace("index.html");
        return;
    }

    // =====================================
    // DISPLAY PATIENT INFORMATION
    // =====================================

    if (patientName) {
        patientName.textContent = profile.full_name || "Friend";
    }

    const today = new Date();

    if (currentDate) {
        currentDate.textContent = today.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    const hour = today.getHours();

    if (greeting) {
        if (hour < 12) {
            greeting.textContent = "Good morning";
        } else if (hour < 17) {
            greeting.textContent = "Good afternoon";
        } else {
            greeting.textContent = "Good evening";
        }
    }

    // =====================================
    // DAILY MESSAGE
    // =====================================

    const messages = [
        "Every day is a new opportunity for a little joy.",
        "Take your time. There is no rush.",
        "Small moments can make beautiful memories.",
        "You are doing wonderfully. Keep going!",
        "Today is a good day to smile and explore.",
        "A little progress each day adds up.",
        "You deserve a peaceful and happy day."
    ];

    const dayIndex = Math.floor(
        today.getTime() / (1000 * 60 * 60 * 24)
    ) % messages.length;

    if (dailyMessage) {
        dailyMessage.textContent = messages[dayIndex];
    }

    // =====================================
    // NAVIGATION
    // =====================================

    function hideAllViews() {

        if (dashboardHome) dashboardHome.hidden = true;

        allFeatureSections.forEach(section => {
            section.hidden = true;
        });

    }

    function showView(section) {

        hideAllViews();

        if (section) section.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    function showDashboard() {

        hideAllViews();

        if (dashboardHome) dashboardHome.hidden = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

    document.querySelectorAll("[data-feature]").forEach(button => {

        button.addEventListener("click", async () => {

            const feature = button.dataset.feature;

            if (feature === "companion") {
                showView(companionSection);
            }

            else if (feature === "games") {
                showView(gamesSection);
                showGamesMenu();
            }

            else if (feature === "routine") {
                showView(routineSection);
            }

            else if (feature === "journal") {
                showView(journalSection);
                await loadJournal();
            }

            else if (feature === "skincare") {
                showView(skincareSection);
                loadSkincareProgress();
            }

            else if (feature === "family") {

                showDashboard();

                await loadCaregiverConnection();

                document.getElementById("familySection")
                    ?.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });

            }

        });

    });

    document.querySelectorAll(".back-dashboard-button")
        .forEach(button => {
            button.addEventListener("click", showDashboard);
        });

    closeJournalButton?.addEventListener("click", showDashboard);

    // =====================================
    // LOGOUT
    // =====================================

    logoutButton?.addEventListener("click", async () => {

        logoutButton.disabled = true;
        logoutButton.textContent = "Logging out...";

        const { error } = await supabase.auth.signOut();

        if (error) {

            console.error("Logout error:", error);

            alert("Unable to log out. Please try again.");

            logoutButton.disabled = false;
            logoutButton.textContent = "Log out";

            return;
        }

        window.location.replace("index.html");

    });

    // =====================================
    // JOURNAL
    // =====================================

    async function loadJournal() {

        if (!journalList) return;

        journalList.textContent = "Loading your journal entries...";

        try {

            const { data: entries, error } = await supabase
                .from("journal_entries")
                .select("id, title, content, created_at")
                .eq("user_id", userId)
                .order("created_at", { ascending: false });

            if (error) throw error;

            if (!entries || entries.length === 0) {

                journalList.textContent =
                    "You haven't written any journal entries yet. Start with your first memory!";

                return;
            }

            journalList.innerHTML = "";

            entries.forEach(entry => {

                const card = document.createElement("div");
                card.className = "journal-entry-card";

                const title = document.createElement("h4");
                title.textContent = entry.title || "Untitled Entry";

                const content = document.createElement("p");
                content.textContent = entry.content || "";

                const date = document.createElement("time");
                date.dateTime = entry.created_at;

                date.textContent = new Date(entry.created_at)
                    .toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short"
                    });

                card.append(title, content, date);
                journalList.appendChild(card);

            });

        } catch (error) {

            console.error("Journal loading error:", error);

            journalList.textContent =
                "Unable to load journal entries. Please try again.";

        }

    }

    journalForm?.addEventListener("submit", async event => {

        event.preventDefault();

        const title = journalTitle?.value.trim() || "";
        const content = journalContent?.value.trim() || "";

        if (journalMessage) journalMessage.textContent = "";

        if (!title || !content) {
            if (journalMessage) {
                journalMessage.textContent =
                    "Please enter a title and your thoughts.";
            }
            return;
        }

        if (saveJournalButton) {
            saveJournalButton.disabled = true;
            saveJournalButton.textContent = "Saving...";
        }

        try {

            const { error } = await supabase
                .from("journal_entries")
                .insert({
                    user_id: userId,
                    title,
                    content
                });

            if (error) throw error;

            journalMessage.textContent =
                "Your journal entry has been saved successfully!";

            journalForm.reset();

            await loadJournal();

        } catch (error) {

            console.error("Journal saving error:", error);

            journalMessage.textContent =
                "Unable to save your entry. Please try again.";

        } finally {

            if (saveJournalButton) {
                saveJournalButton.disabled = false;
                saveJournalButton.textContent = "Save Journal Entry";
            }

        }

    });

    // =====================================
    // CAREGIVER CONNECTION
    // =====================================

    async function loadCaregiverConnection() {

        if (!caregiverConnectionStatus) return;

        caregiverConnectionStatus.textContent =
            "Checking connection status...";

        try {

            const { data: connections, error } = await supabase
                .from("caregiver_connections")
                .select("id, caregiver_id")
                .eq("patient_id", userId);

            if (error) throw error;

            if (!connections || connections.length === 0) {

                caregiverConnectionStatus.textContent =
                    "You haven't connected a caregiver yet.";

                return;
            }

            const caregiverIds = connections.map(
                connection => connection.caregiver_id
            );

            const { data: caregivers, error: caregiverError } =
                await supabase
                    .from("profiles")
                    .select("id, full_name")
                    .in("id", caregiverIds)
                    .eq("role", "caregiver");

            if (caregiverError) throw caregiverError;

            caregiverConnectionStatus.innerHTML = "";

            const heading = document.createElement("p");

            heading.textContent =
                `You are connected with ${connections.length} caregiver(s).`;

            caregiverConnectionStatus.appendChild(heading);

            const caregiverList = document.createElement("div");
            caregiverList.className = "connected-caregiver-list";

            connections.forEach(connection => {

                const caregiver = caregivers?.find(
                    person => person.id === connection.caregiver_id
                );

                const caregiverCard = document.createElement("div");
                caregiverCard.className = "caregiver-card";

                const name = document.createElement("h4");
                name.textContent = caregiver?.full_name || "Caregiver";

                const status = document.createElement("p");
                status.textContent = "Connected";

                caregiverCard.append(name, status);
                caregiverList.appendChild(caregiverCard);

            });

            caregiverConnectionStatus.appendChild(caregiverList);

        } catch (error) {

            console.error("Connection loading error:", error);

            caregiverConnectionStatus.textContent =
                "Unable to check connection status. Please try again.";

        }

    }

    caregiverConnectionForm?.addEventListener("submit", async event => {

        event.preventDefault();

        const caregiverId = caregiverIdInput?.value.trim() || "";

        if (caregiverConnectionMessage) {
            caregiverConnectionMessage.textContent = "";
        }

        if (!caregiverId) {
            caregiverConnectionMessage.textContent =
                "Please enter a caregiver ID.";
            return;
        }

        if (caregiverId === userId) {
            caregiverConnectionMessage.textContent =
                "You cannot connect your own account.";
            return;
        }

        if (connectCaregiverButton) {
            connectCaregiverButton.disabled = true;
            connectCaregiverButton.textContent = "Connecting...";
        }

        try {

            const { data, error } = await supabase.rpc(
                "connect_caregiver",
                {
                    caregiver_uuid: caregiverId
                }
            );

            if (error) throw error;

            if (data === "connected") {

                caregiverConnectionMessage.textContent =
                    "Caregiver connected successfully!";

                caregiverConnectionForm.reset();

                await loadCaregiverConnection();

            } else if (data === "already_connected") {

                caregiverConnectionMessage.textContent =
                    "You are already connected with this caregiver.";

                await loadCaregiverConnection();

            } else if (data === "caregiver_not_found") {

                caregiverConnectionMessage.textContent =
                    "Caregiver not found. Please check the ID.";

            } else if (data === "not_patient") {

                caregiverConnectionMessage.textContent =
                    "Only patient accounts can connect caregivers.";

            } else {

                caregiverConnectionMessage.textContent =
                    "Please log in again and try.";

            }

        } catch (error) {

            console.error("Caregiver connection error:", error);

            caregiverConnectionMessage.textContent =
                "Unable to connect. Please check the caregiver ID and try again.";

        } finally {

            if (connectCaregiverButton) {
                connectCaregiverButton.disabled = false;
                connectCaregiverButton.textContent = "Connect Caregiver";
            }

        }

    });

    // =====================================
    // REMINDERS
    // =====================================

    function updateMinimumReminderTime() {

        if (!reminderTime) return;

        const localNow = new Date();

        localNow.setMinutes(
            localNow.getMinutes() - localNow.getTimezoneOffset()
        );

        reminderTime.min = localNow.toISOString().slice(0, 16);

    }

    updateMinimumReminderTime();

    async function completeReminder(reminder, button) {

        button.disabled = true;
        button.textContent = "Updating...";

        try {

            const { error } = await supabase
                .from("reminders")
                .update({ is_completed: true })
                .eq("id", reminder.id)
                .eq("user_id", userId);

            if (error) throw error;

            reminderMessage.textContent =
                "Reminder marked as completed!";

            await loadReminders();

        } catch (error) {

            console.error("Completion error:", error);

            reminderMessage.textContent =
                "Unable to update reminder. Please try again.";

            button.disabled = false;
            button.textContent = "Mark done";

        }

    }

    async function loadReminders() {

        if (!reminderList) return;

        reminderList.textContent = "Loading reminders...";

        try {

            const { data: reminders, error } = await supabase
                .from("reminders")
                .select("*")
                .eq("user_id", userId)
                .order("reminder_time", { ascending: true });

            if (error) throw error;

            if (!reminders || reminders.length === 0) {

                reminderList.textContent =
                    "You have no reminders yet. Add your first reminder above!";

                return;
            }

            reminderList.innerHTML = "";

            reminders.forEach(reminder => {

                const item = document.createElement("div");
                item.className = "reminder-item";

                if (reminder.is_completed) {
                    item.classList.add("completed");
                }

                const details = document.createElement("div");

                const title = document.createElement("h4");
                title.textContent = reminder.title;

                const description = document.createElement("p");
                description.textContent = reminder.description || "";

                const time = document.createElement("time");
                time.dateTime = reminder.reminder_time;

                time.textContent = new Date(reminder.reminder_time)
                    .toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short"
                    });

                details.append(title, description, time);

                const actions = document.createElement("div");
                actions.className = "reminder-actions";

                const completeButton = document.createElement("button");
                completeButton.type = "button";

                if (reminder.is_completed) {

                    completeButton.textContent = "Completed";
                    completeButton.disabled = true;

                } else {

                    completeButton.textContent = "Mark done";

                    completeButton.addEventListener("click", () => {
                        completeReminder(reminder, completeButton);
                    });

                }

                actions.appendChild(completeButton);
                item.append(details, actions);
                reminderList.appendChild(item);

            });

        } catch (error) {

            console.error("Reminder loading error:", error);

            reminderList.textContent =
                "Unable to load reminders. Please try again.";

        }

    }

    reminderForm?.addEventListener("submit", async event => {

        event.preventDefault();

        const title = reminderTitle?.value.trim() || "";
        const description = reminderDescription?.value.trim() || "";
        const selectedTime = reminderTime?.value || "";

        if (reminderMessage) reminderMessage.textContent = "";

        if (!title || !selectedTime) {
            reminderMessage.textContent =
                "Please enter a title and date/time.";
            return;
        }

        const selectedDate = new Date(selectedTime);

        if (
            Number.isNaN(selectedDate.getTime()) ||
            selectedDate <= new Date()
        ) {
            reminderMessage.textContent =
                "Please choose a future date and time.";
            return;
        }

        if (addReminderButton) {
            addReminderButton.disabled = true;
            addReminderButton.textContent = "Saving...";
        }

        try {

            const { error } = await supabase
                .from("reminders")
                .insert({
                    user_id: userId,
                    title,
                    description,
                    reminder_time: selectedDate.toISOString(),
                    is_completed: false
                });

            if (error) throw error;

            reminderMessage.textContent =
                "Your reminder has been saved successfully!";

            reminderForm.reset();

            updateMinimumReminderTime();

            await loadReminders();

        } catch (error) {

            console.error("Reminder saving error:", error);

            reminderMessage.textContent =
                "Unable to save reminder. Please try again.";

        } finally {

            if (addReminderButton) {
                addReminderButton.disabled = false;
                addReminderButton.textContent = "+ Add Reminder";
            }

        }

    });

    // =====================================
    // SKINCARE AND DAILY SELF-CARE
    // =====================================

    // Progress is saved separately for each patient
    // and resets automatically on a new day.

    const skincareStorageKey = `eldora_skincare_${userId}`;

    function getTodayDate() {

        const date = new Date();

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }

    function getSkincareData() {

        try {

            const savedData = localStorage.getItem(skincareStorageKey);

            if (!savedData) {
                return {
                    date: getTodayDate(),
                    completed: []
                };
            }

            const data = JSON.parse(savedData);

            // Start fresh when the date changes.

            if (data.date !== getTodayDate()) {
                return {
                    date: getTodayDate(),
                    completed: []
                };
            }

            return {
                date: getTodayDate(),
                completed: Array.isArray(data.completed)
                    ? data.completed
                    : []
            };

        } catch (error) {

            console.error("Skincare data loading error:", error);

            return {
                date: getTodayDate(),
                completed: []
            };

        }

    }

    function saveSkincareData(data) {

        try {

            localStorage.setItem(
                skincareStorageKey,
                JSON.stringify(data)
            );

            return true;

        } catch (error) {

            console.error("Skincare saving error:", error);

            if (skincareProgress) {
                skincareProgress.textContent =
                    "Unable to save your progress on this device.";
            }

            return false;

        }

    }

    function updateSkincareProgress() {

        if (!skincareTasks.length) return;

        const totalTasks = skincareTasks.length;

        const completedTasks = Array.from(skincareTasks)
            .filter(task => task.checked)
            .length;

        const percentage = totalTasks > 0
            ? Math.round((completedTasks / totalTasks) * 100)
            : 0;

        if (skincareProgress) {

            skincareProgress.textContent =
                `You have completed ${completedTasks} of ${totalTasks} activities today.`;

        }

        if (skincareProgressBar) {

            skincareProgressBar.style.width = `${percentage}%`;

            skincareProgressBar.setAttribute(
                "aria-valuenow",
                percentage
            );

        }

        const completedIndexes = Array.from(skincareTasks)
            .map((task, index) => task.checked ? index : null)
            .filter(index => index !== null);

        saveSkincareData({
            date: getTodayDate(),
            completed: completedIndexes
        });

    }

    function loadSkincareProgress() {

        if (!skincareTasks.length) return;

        const data = getSkincareData();

        skincareTasks.forEach((task, index) => {

            task.checked = data.completed.includes(index);

        });

        const completedTasks = Array.from(skincareTasks)
            .filter(task => task.checked)
            .length;

        const totalTasks = skincareTasks.length;

        const percentage = totalTasks > 0
            ? Math.round((completedTasks / totalTasks) * 100)
            : 0;

        if (skincareProgress) {

            skincareProgress.textContent =
                `You have completed ${completedTasks} of ${totalTasks} activities today.`;

        }

        if (skincareProgressBar) {

            skincareProgressBar.style.width = `${percentage}%`;

            skincareProgressBar.setAttribute(
                "aria-valuenow",
                percentage
            );

        }

    }

    // Save progress whenever a task is checked or unchecked.

    skincareTasks.forEach(task => {

        task.addEventListener("change", () => {
            updateSkincareProgress();
        });

    });

    // Reset the daily checklist.

    resetSkincareButton?.addEventListener("click", () => {

        const shouldReset = window.confirm(
            "Would you like to reset your daily self-care checklist?"
        );

        if (!shouldReset) return;

        skincareTasks.forEach(task => {
            task.checked = false;
        });

        updateSkincareProgress();

        if (skincareProgress) {
            skincareProgress.textContent =
                "Your checklist has been reset. Start again whenever you are ready!";
        }

    });

    // Load today's saved progress.

    loadSkincareProgress();

    // =====================================
    // TALK TO ELDORA - LANGUAGE SETTINGS
    // =====================================

    let selectedLanguage = "en-IN";
    let lastEldoraResponse = "";
    let recognition = null;
    let isListening = false;

    // Add language selector and repeat button automatically.

    const voiceControls = startVoiceButton?.parentElement;

    let languageSelect = null;
    let repeatSpeechButton = null;

    if (voiceControls) {

        const languageLabel = document.createElement("label");

        languageLabel.textContent = "Voice language: ";
        languageLabel.htmlFor = "eldoraVoiceLanguage";

        languageSelect = document.createElement("select");
        languageSelect.id = "eldoraVoiceLanguage";
        languageSelect.setAttribute("aria-label", "Choose voice language");

        const englishOption = document.createElement("option");
        englishOption.value = "en-IN";
        englishOption.textContent = "English";

        const hindiOption = document.createElement("option");
        hindiOption.value = "hi-IN";
        hindiOption.textContent = "हिन्दी (Hindi)";

        languageSelect.append(englishOption, hindiOption);

        repeatSpeechButton = document.createElement("button");
        repeatSpeechButton.type = "button";
        repeatSpeechButton.textContent = "🔁 Repeat response";
        repeatSpeechButton.className = "voice-button";

        if (startVoiceButton) {
            voiceControls.insertBefore(languageLabel, startVoiceButton);
            voiceControls.insertBefore(languageSelect, startVoiceButton);
            voiceControls.insertBefore(repeatSpeechButton, startVoiceButton);
        } else {
            voiceControls.append(languageLabel, languageSelect, repeatSpeechButton);
        }

        languageSelect.addEventListener("change", () => {

            selectedLanguage = languageSelect.value;

            if (recognition) {
                recognition.lang = selectedLanguage;
            }

            if (voiceMessage) {
                voiceMessage.textContent =
                    selectedLanguage === "hi-IN"
                        ? "भाषा हिन्दी में बदल दी गई है।"
                        : "Voice language changed to English.";
            }

        });

    }

    // =====================================
    // CHAT MESSAGE DISPLAY
    // =====================================

    function addChatMessage(sender, message) {

        if (!chatMessages) return;

        const bubble = document.createElement("div");

        bubble.className = sender === "Eldora"
            ? "chat-bubble eldora-bubble"
            : "chat-bubble user-bubble";

        const name = document.createElement("strong");
        name.textContent = sender;

        const text = document.createElement("p");
        text.textContent = message;

        bubble.append(name, text);

        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;

    }

    // =====================================
    // ELDORA RESPONSES - ENGLISH AND HINDI
    // =====================================

    function getEldoraResponse(message) {

        const text = message.toLowerCase();

        const hindi = selectedLanguage === "hi-IN";

        if (
            /\b(hello|hi|hey|good morning|good evening)\b/.test(text) ||
            /(नमस्ते|नमस्कार|सुप्रभात|हैलो|हाय)/.test(text)
        ) {
            return hindi
                ? "नमस्ते! आपसे बात करके मुझे बहुत अच्छा लग रहा है। आपका दिन कैसा रहा?"
                : "Hello! It is wonderful to hear from you. How has your day been?";
        }

        if (
            /\b(sad|lonely|upset|worried|anxious)\b/.test(text) ||
            /(उदास|अकेला|अकेली|परेशान|चिंता|दुखी)/.test(text)
        ) {
            return hindi
                ? "मुझे खुशी है कि आपने अपनी बात मुझसे साझा की। आपकी भावनाएँ महत्वपूर्ण हैं। क्या आप मुझे थोड़ा और बताना चाहेंगे?"
                : "Thank you for sharing that with me. Your feelings matter. Would you like to tell me a little more?";
        }

        if (
            /\b(happy|great|wonderful|excited|good)\b/.test(text) ||
            /(खुश|अच्छा|बहुत अच्छा|प्रसन्न)/.test(text)
        ) {
            return hindi
                ? "यह सुनकर बहुत अच्छा लगा! आज ऐसी कौन सी बात हुई जिससे आपको खुशी मिली?"
                : "That is lovely to hear! What made you feel happy today?";
        }

        if (
            /\b(family|son|daughter|grandchildren|grandchild)\b/.test(text) ||
            /(परिवार|बेटा|बेटी|पोता|पोती|नाती|नातिन)/.test(text)
        ) {
            return hindi
                ? "परिवार के साथ बिताए पल बहुत खास होते हैं। क्या आप मुझे अपने परिवार के किसी सदस्य के बारे में बताना चाहेंगे?"
                : "Family moments can be so special. Would you like to tell me about someone in your family?";
        }

        if (
            /\b(food|eat|lunch|dinner|breakfast|cooking)\b/.test(text) ||
            /(खाना|भोजन|नाश्ता|दोपहर|रात का खाना|रसोई)/.test(text)
        ) {
            return hindi
                ? "खाने से कई प्यारी यादें जुड़ी होती हैं। आपका पसंदीदा खाना कौन सा है?"
                : "Food can bring back lovely memories. What is your favourite meal?";
        }

        if (
            /\b(music|song|sing|dance)\b/.test(text) ||
            /(संगीत|गाना|गीत|नाचना|नृत्य)/.test(text)
        ) {
            return hindi
                ? "संगीत हर पल को खास बना सकता है! आपको किस तरह के गाने पसंद हैं?"
                : "Music makes many moments special! What kind of music do you enjoy?";
        }

        if (
            /\b(story|stories|joke|funny)\b/.test(text) ||
            /(कहानी|किस्सा|चुटकुला|मजेदार)/.test(text)
        ) {
            return hindi
                ? "एक छोटा सा मजेदार सवाल: फूल क्यों मुस्कुराया? क्योंकि उसका दिन खिल रहा था! क्या आप एक और कहानी सुनना चाहेंगे?"
                : "Here is a little thought: Why did the flower smile? Because it had a blooming good day! Would you like another cheerful story?";
        }

        if (
            /\b(memory|memories|remember|forget)\b/.test(text) ||
            /(याद|यादें|भूलना|भूल गया|भूल गई)/.test(text)
        ) {
            return hindi
                ? "यादें बहुत अनमोल होती हैं। हम आराम से उन बातों के बारे में बात कर सकते हैं जो आपके लिए महत्वपूर्ण हैं।"
                : "Memories are precious. We can take our time and talk about things that are important to you.";
        }

        if (
            /\b(thank|thanks)\b/.test(text) ||
            /(धन्यवाद|शुक्रिया)/.test(text)
        ) {
            return hindi
                ? "आपका स्वागत है! मुझे आपसे बात करके अच्छा लगा।"
                : "You are very welcome! I am glad we could have this conversation.";
        }

        if (
            /\b(goodbye|bye|see you)\b/.test(text) ||
            /(अलविदा|फिर मिलेंगे|बाय)/.test(text)
        ) {
            return hindi
                ? "आपसे बात करके बहुत अच्छा लगा। आपका दिन शांतिपूर्ण और खुशहाल हो। आप जब चाहें एल्डोरा से फिर बात कर सकते हैं!"
                : "It was lovely talking with you. Have a peaceful day. You can visit Eldora again whenever you like!";
        }

        return hindi
            ? "यह सुनकर अच्छा लगा। मैं आपकी बात और सुनना चाहूँगी। क्या आप मुझे इसके बारे में थोड़ा और बता सकते हैं?"
            : "That sounds interesting. I would love to hear more. Can you tell me a little more about it?";

    }

    // =====================================
    // TEXT TO SPEECH
    // =====================================

    function speakText(message) {

        if (!("speechSynthesis" in window)) {

            if (voiceMessage) {
                voiceMessage.textContent =
                    "Spoken responses are not supported in this browser.";
            }

            return;
        }

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(message);

        utterance.lang = selectedLanguage;
        utterance.rate = 0.88;
        utterance.pitch = 1;

        const voices = window.speechSynthesis.getVoices();

        const preferredVoice = voices.find(voice =>
            voice.lang.toLowerCase() === selectedLanguage.toLowerCase()
        ) || voices.find(voice =>
            voice.lang.toLowerCase().startsWith(
                selectedLanguage.split("-")[0].toLowerCase()
            )
        );

        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        utterance.onstart = () => {

            if (voiceMessage) {
                voiceMessage.textContent =
                    selectedLanguage === "hi-IN"
                        ? "एल्डोरा बोल रही है..."
                        : "Eldora is speaking...";
            }

        };

        utterance.onend = () => {

            if (voiceMessage) {
                voiceMessage.textContent =
                    selectedLanguage === "hi-IN"
                        ? "सुनने के लिए धन्यवाद। आप फिर से बात कर सकते हैं।"
                        : "Eldora has finished speaking.";
            }

        };

        utterance.onerror = event => {

            console.error("Speech synthesis error:", event.error);

            if (voiceMessage) {
                voiceMessage.textContent =
                    "Unable to play the spoken response. You can still read it above.";
            }

        };

        window.speechSynthesis.speak(utterance);

    }

    // =====================================
    // SEND CHAT MESSAGE
    // =====================================

    function sendChatMessage(message) {

        const cleanMessage = message.trim();

        if (!cleanMessage) return;

        addChatMessage("You", cleanMessage);

        if (chatInput) {
            chatInput.value = "";
        }

        const response = getEldoraResponse(cleanMessage);

        lastEldoraResponse = response;

        addChatMessage("Eldora", response);

        speakText(response);

    }

    chatForm?.addEventListener("submit", event => {

        event.preventDefault();

        sendChatMessage(chatInput?.value || "");

    });

    document.querySelectorAll(".chat-suggestion").forEach(button => {

        button.addEventListener("click", () => {
            sendChatMessage(button.dataset.message || "");
        });

    });

    // =====================================
    // REPEAT LAST RESPONSE
    // =====================================

    repeatSpeechButton?.addEventListener("click", () => {

        if (!lastEldoraResponse) {

            if (voiceMessage) {
                voiceMessage.textContent =
                    "There is no response to repeat yet.";
            }

            return;
        }

        speakText(lastEldoraResponse);

    });

    // =====================================
    // VOICE INPUT
    // =====================================

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {

        recognition = new SpeechRecognition();

        recognition.lang = selectedLanguage;
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {

            isListening = true;

            if (voiceMessage) {
                voiceMessage.textContent =
                    selectedLanguage === "hi-IN"
                        ? "सुन रही हूँ... कृपया बोलें।"
                        : "Listening... Please speak.";
            }

            if (startVoiceButton) {
                startVoiceButton.disabled = true;
                startVoiceButton.textContent =
                    selectedLanguage === "hi-IN"
                        ? "🎤 सुन रही हूँ..."
                        : "🎤 Listening...";
            }

        };

        recognition.onresult = event => {

            const transcript = event.results[0][0].transcript;

            if (chatInput) {
                chatInput.value = transcript;
            }

            sendChatMessage(transcript);

            if (voiceMessage) {
                voiceMessage.textContent =
                    selectedLanguage === "hi-IN"
                        ? "आपका संदेश प्राप्त हो गया है।"
                        : "Your message was received.";
            }

        };

        recognition.onerror = event => {

            console.error("Voice recognition error:", event.error);

            const errorMessages = {
                "not-allowed": "Microphone permission was denied. Please allow microphone access in your browser.",
                "no-speech": "No speech was detected. Please try speaking again.",
                "audio-capture": "No microphone was detected. Please check your microphone.",
                "network": "A network error interrupted voice input. Please try again.",
                "aborted": "Voice input was stopped."
            };

            if (voiceMessage) {
                voiceMessage.textContent =
                    errorMessages[event.error] ||
                    "Voice input was unavailable. Please try typing instead.";
            }

        };

        recognition.onend = () => {

            isListening = false;

            if (startVoiceButton) {
                startVoiceButton.disabled = false;
                startVoiceButton.textContent =
                    selectedLanguage === "hi-IN"
                        ? "🎤 एल्डोरा से बात करें"
                        : "🎤 Speak to Eldora";
            }

        };

    } else {

        if (startVoiceButton) {
            startVoiceButton.disabled = true;
            startVoiceButton.textContent = "Voice input unavailable";
        }

        if (voiceMessage) {
            voiceMessage.textContent =
                "Your browser does not support voice input. You can still type messages.";
        }

    }

    // =====================================
    // START MICROPHONE
    // =====================================

    startVoiceButton?.addEventListener("click", () => {

        if (!recognition || isListening) return;

        recognition.lang = selectedLanguage;

        try {

            recognition.start();

        } catch (error) {

            console.error("Microphone error:", error);

            if (voiceMessage) {
                voiceMessage.textContent =
                    "Unable to start the microphone. Please try again.";
            }

        }

    });

    // =====================================
    // STOP SPEECH AND MICROPHONE
    // =====================================

    stopSpeechButton?.addEventListener("click", () => {

        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }

        if (recognition && isListening) {
            recognition.stop();
        }

        if (voiceMessage) {
            voiceMessage.textContent = "Speech stopped.";
        }

    });

    // =====================================
    // MEMORY GAMES NAVIGATION
    // =====================================

    function showGamesMenu() {

        if (gamesMenu) gamesMenu.hidden = false;

        [pairsGame, sequenceGame, objectsGame].forEach(game => {
            if (game) game.hidden = true;
        });

    }

    function openGame(game) {

        if (gamesMenu) gamesMenu.hidden = true;

        [pairsGame, sequenceGame, objectsGame].forEach(section => {
            if (section) section.hidden = true;
        });

        if (game) game.hidden = false;

    }

    document.querySelectorAll("[data-game]").forEach(button => {

        button.addEventListener("click", () => {

            const game = button.dataset.game;

            if (game === "pairs") {
                openGame(pairsGame);
                startPairsGame();
            }

            else if (game === "sequence") {
                openGame(sequenceGame);
                resetSequenceGame();
            }

            else if (game === "objects") {
                openGame(objectsGame);
                startObjectGame();
            }

        });

    });

    document.querySelectorAll(".back-games-button").forEach(button => {
        button.addEventListener("click", showGamesMenu);
    });

    // =====================================
    // GAME 1 - MATCH THE PAIRS
    // =====================================

    const pairEmojis = [
        "🍎", "🌷", "🐱", "🌞", "🏠", "⭐"
    ];

    let selectedCards = [];
    let matchedPairs = 0;
    let pairsLocked = false;

    function startPairsGame() {

        if (!pairsGrid) return;

        pairsGrid.innerHTML = "";

        selectedCards = [];
        matchedPairs = 0;
        pairsLocked = false;

        if (pairsMessage) {
            pairsMessage.textContent = "Find your first matching pair!";
        }

        if (pairsScore) {
            pairsScore.textContent = "Matches: 0 / 6";
        }

        const cards = [...pairEmojis, ...pairEmojis]
            .sort(() => Math.random() - 0.5);

        cards.forEach(emoji => {

            const card = document.createElement("button");

            card.type = "button";
            card.className = "memory-pair-card";
            card.textContent = "❔";
            card.setAttribute("aria-label", "Hidden card");

            card.addEventListener("click", () => {

                if (
                    pairsLocked ||
                    card.classList.contains("matched") ||
                    selectedCards.some(item => item.card === card)
                ) {
                    return;
                }

                card.textContent = emoji;
                card.classList.add("revealed");
                card.setAttribute("aria-label", emoji);

                selectedCards.push({
                    card,
                    emoji
                });

                if (selectedCards.length === 2) {

                    pairsLocked = true;

                    const [first, second] = selectedCards;

                    if (first.emoji === second.emoji) {

                        first.card.classList.add("matched");
                        second.card.classList.add("matched");

                        matchedPairs++;

                        if (pairsScore) {
                            pairsScore.textContent =
                                `Matches: ${matchedPairs} / 6`;
                        }

                        if (pairsMessage) {
                            pairsMessage.textContent =
                                "Wonderful! You found a matching pair.";
                        }

                        selectedCards = [];
                        pairsLocked = false;

                        if (matchedPairs === 6 && pairsMessage) {
                            pairsMessage.textContent =
                                "🎉 Fantastic! You found all the matching pairs!";
                        }

                    } else {

                        if (pairsMessage) {
                            pairsMessage.textContent =
                                "Good try! Let's find another pair.";
                        }

                        setTimeout(() => {

                            first.card.textContent = "❔";
                            second.card.textContent = "❔";

                            first.card.classList.remove("revealed");
                            second.card.classList.remove("revealed");

                            first.card.setAttribute("aria-label", "Hidden card");
                            second.card.setAttribute("aria-label", "Hidden card");

                            selectedCards = [];
                            pairsLocked = false;

                        }, 900);

                    }

                }

            });

            pairsGrid.appendChild(card);

        });

    }

    restartPairsButton?.addEventListener("click", startPairsGame);

    // =====================================
    // GAME 2 - REMEMBER THE SEQUENCE
    // =====================================

    let currentSequence = [];

    function resetSequenceGame() {

        currentSequence = [];

        if (sequenceDisplay) {
            sequenceDisplay.textContent = "Ready?";
        }

        if (sequenceMessage) {
            sequenceMessage.textContent =
                "Press Start when you are ready.";
        }

        if (sequenceScore) {
            sequenceScore.textContent = "";
        }

        if (sequenceAnswerArea) {
            sequenceAnswerArea.hidden = true;
        }

        if (sequenceInput) {
            sequenceInput.value = "";
        }

        if (startSequenceButton) {
            startSequenceButton.hidden = false;
            startSequenceButton.disabled = false;
            startSequenceButton.textContent = "Start";
        }

    }

    startSequenceButton?.addEventListener("click", () => {

        currentSequence = Array.from(
            { length: 3 },
            () => Math.floor(Math.random() * 9) + 1
        );

        if (sequenceDisplay) {
            sequenceDisplay.textContent = currentSequence.join("  ");
        }

        if (sequenceMessage) {
            sequenceMessage.textContent =
                "Look carefully! Remember the numbers.";
        }

        startSequenceButton.disabled = true;

        setTimeout(() => {

            if (sequenceDisplay) {
                sequenceDisplay.textContent = "•••";
            }

            if (sequenceMessage) {
                sequenceMessage.textContent =
                    "Now enter the numbers in the correct order.";
            }

            if (sequenceAnswerArea) {
                sequenceAnswerArea.hidden = false;
            }

            sequenceInput?.focus();

        }, 3000);

    });

    checkSequenceButton?.addEventListener("click", () => {

        const answer = sequenceInput?.value.trim() || "";

        const enteredNumbers = answer
            .split(/[\s,]+/)
            .filter(Boolean);

        if (
            enteredNumbers.length !== currentSequence.length ||
            !enteredNumbers.every(value => /^\d$/.test(value))
        ) {

            if (sequenceMessage) {
                sequenceMessage.textContent =
                    "Please enter all three numbers.";
            }

            return;
        }

        const isCorrect =
            enteredNumbers.join("") === currentSequence.join("");

        if (isCorrect) {

            if (sequenceMessage) {
                sequenceMessage.textContent =
                    "🎉 Excellent! You remembered the sequence correctly!";
            }

            if (sequenceScore) {
                sequenceScore.textContent = "Wonderful work!";
            }

        } else {

            if (sequenceMessage) {
                sequenceMessage.textContent =
                    `Good effort! The correct sequence was ${currentSequence.join(" ")}.`;
            }

            if (sequenceScore) {
                sequenceScore.textContent =
                    "Keep practising. Every try is worthwhile!";
            }

        }

        if (sequenceAnswerArea) {
            sequenceAnswerArea.hidden = true;
        }

        if (startSequenceButton) {
            startSequenceButton.hidden = false;
            startSequenceButton.disabled = false;
            startSequenceButton.textContent = "Play Again";
        }

    });

    // =====================================
    // GAME 3 - EVERYDAY OBJECTS
    // =====================================

    const objectQuestions = [
        {
            emoji: "🍎",
            question: "What is this fruit?",
            options: ["Apple", "Banana", "Orange"],
            answer: "Apple"
        },
        {
            emoji: "⏰",
            question: "What tells us the time?",
            options: ["Clock", "Book", "Cup"],
            answer: "Clock"
        },
        {
            emoji: "☂️",
            question: "What do we use in the rain?",
            options: ["Umbrella", "Plate", "Pillow"],
            answer: "Umbrella"
        },
        {
            emoji: "📚",
            question: "What do we read?",
            options: ["Books", "Shoes", "Spoons"],
            answer: "Books"
        },
        {
            emoji: "🪥",
            question: "What do we use to clean our teeth?",
            options: ["Toothbrush", "Comb", "Towel"],
            answer: "Toothbrush"
        }
    ];

    let objectQuestionIndex = 0;
    let objectCorrectAnswers = 0;

    function startObjectGame() {

        objectQuestionIndex = 0;
        objectCorrectAnswers = 0;

        if (!nextObjectButton) return;

        nextObjectButton.onclick = null;

        showObjectQuestion();

    }

    function showObjectQuestion() {

        const question = objectQuestions[objectQuestionIndex];

        if (!question) return;

        if (objectEmoji) {
            objectEmoji.textContent = question.emoji;
        }

        if (objectPrompt) {
            objectPrompt.textContent = question.question;
        }

        if (objectMessage) {
            objectMessage.textContent = "Choose your answer.";
        }

        if (objectScore) {
            objectScore.textContent =
                `Question ${objectQuestionIndex + 1} of ${objectQuestions.length}`;
        }

        if (!objectOptions || !nextObjectButton) return;

        objectOptions.innerHTML = "";

        nextObjectButton.hidden = true;
        nextObjectButton.onclick = null;

        question.options.forEach(option => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "object-option-button";
            button.textContent = option;

            button.addEventListener("click", () => {

                const buttons = objectOptions.querySelectorAll("button");

                buttons.forEach(item => {
                    item.disabled = true;
                });

                if (option === question.answer) {

                    objectCorrectAnswers++;

                    if (objectMessage) {
                        objectMessage.textContent =
                            "🎉 Correct! Very well done!";
                    }

                    button.classList.add("correct");

                } else {

                    if (objectMessage) {
                        objectMessage.textContent =
                            `Good try! The correct answer is ${question.answer}.`;
                    }

                    button.classList.add("incorrect");

                    buttons.forEach(item => {

                        if (item.textContent === question.answer) {
                            item.classList.add("correct");
                        }

                    });

                }

                nextObjectButton.hidden = false;

                nextObjectButton.textContent =
                    objectQuestionIndex === objectQuestions.length - 1
                        ? "See My Result"
                        : "Next Question →";

            });

            objectOptions.appendChild(button);

        });

    }

    nextObjectButton?.addEventListener("click", () => {

        if (objectQuestionIndex === objectQuestions.length - 1) {

            if (objectEmoji) {
                objectEmoji.textContent = "🌼";
            }

            if (objectPrompt) {
                objectPrompt.textContent =
                    "You completed the Everyday Objects game!";
            }

            if (objectOptions) {
                objectOptions.innerHTML = "";
            }

            if (objectMessage) {
                objectMessage.textContent =
                    `You answered ${objectCorrectAnswers} out of ${objectQuestions.length} correctly.`;
            }

            if (objectScore) {
                objectScore.textContent =
                    "Thank you for playing. Wonderful effort!";
            }

            nextObjectButton.textContent = "Play Again";
            nextObjectButton.onclick = startObjectGame;

            return;
        }

        objectQuestionIndex++;

        showObjectQuestion();

    });

    // =====================================
    // INITIAL LOAD
    // =====================================

    await loadReminders();

    await loadCaregiverConnection();

});
