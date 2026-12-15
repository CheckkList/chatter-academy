// =====================================================
// 🎓 CHATTER ACADEMY — SHIFT CHECKLIST
// =====================================================

// =====================================================
// STORAGE
// =====================================================

const pageConfig = window.CHECKLIST_CONFIG || {};

const storageKey =
    pageConfig.storageKey ||
    "chatter-academy-shift-checklist-v2";

const doneLabel = pageConfig.doneLabel || "выполнено";

let savedState = {};

try {
    const saved = localStorage.getItem(storageKey);

    if (saved) {
        const parsed = JSON.parse(saved);

        if (
            parsed &&
            typeof parsed === "object" &&
            !Array.isArray(parsed)
        ) {
            savedState = parsed;
        }
    }
} catch (error) {
    console.warn(
        "Не удалось загрузить состояние чек-листа:",
        error
    );
}


// =====================================================
// ELEMENTS
// =====================================================

const checklist =
    document.getElementById("checklist");

const progressCount =
    document.getElementById("progress-count");

const progressPercent =
    document.getElementById("progress-percent");

const progressFill =
    document.getElementById("progress-fill");

const completeMessage =
    document.getElementById("complete-message");

const resetButton =
    document.getElementById("reset-button");


// =====================================================
// TOTAL TASKS
// =====================================================

const totalTasks =
    sections.reduce(
        (sum, section) =>
            sum + section.tasks.length,
        0
    );


// =====================================================
// STATE HELPERS
// =====================================================

function isCompleted(index) {
    return savedState[index] === true;
}


function getCompletedCount() {

    let completed = 0;

    for (
        let i = 0;
        i < totalTasks;
        i++
    ) {

        if (isCompleted(i)) {
            completed++;
        }

    }

    return completed;
}


// =====================================================
// SAVE STATE
// =====================================================

function saveState() {

    try {

        localStorage.setItem(
            storageKey,
            JSON.stringify(savedState)
        );

    } catch (error) {

        console.warn(
            "Не удалось сохранить состояние чек-листа:",
            error
        );

    }

}


// =====================================================
// UPDATE PROGRESS
// =====================================================

function updateProgress() {

    const completed =
        getCompletedCount();

    const percentage =
        totalTasks === 0
            ? 0
            : Math.round(
                (completed / totalTasks) * 100
            );


    if (progressCount) {

        progressCount.textContent =
            `${completed} / ${totalTasks} ${doneLabel}`;

    }


    if (progressPercent) {

        progressPercent.textContent =
            `${percentage}%`;

    }


    if (progressFill) {

        progressFill.style.width =
            `${percentage}%`;

    }


    if (completeMessage) {

        if (
            completed === totalTasks &&
            totalTasks > 0
        ) {

            completeMessage.style.display =
                "block";

        } else {

            completeMessage.style.display =
                "none";

        }

    }

}


// =====================================================
// CREATE TASK
// =====================================================

function createTask(
    taskText,
    index
) {

    const task =
        document.createElement("div");

    task.className =
        "academy-task";


    if (isCompleted(index)) {

        task.classList.add(
            "completed"
        );

    }


    // Checkbox
    const checkbox =
        document.createElement("div");

    checkbox.className =
        "academy-checkbox";


    // Text
    const text =
        document.createElement("div");

    text.className =
        "academy-task-text";

    text.textContent =
        taskText;


    // Click
    task.addEventListener(
        "click",
        () => {

            savedState[index] =
                !isCompleted(index);


            task.classList.toggle(
                "completed",
                savedState[index]
            );


            saveState();

            updateProgress();

        }
    );


    task.appendChild(
        checkbox
    );

    task.appendChild(
        text
    );


    return task;
}


// =====================================================
// RENDER CHECKLIST
// =====================================================

function renderChecklist() {

    if (!checklist) {

        console.error(
            "Ошибка: элемент #checklist не найден."
        );

        return;

    }


    checklist.innerHTML = "";


    let globalIndex = 0;

    let lastGroup = null;


    sections.forEach(
        (section) => {

            const sectionElement =
                document.createElement("section");

            sectionElement.className =
                "academy-section";

            if (section.tag) {

                sectionElement.classList.add(
                    "tag-" + section.tag
                );

            }


            if (
                section.group &&
                section.group !== lastGroup
            ) {

                const groupTitle =
                    document.createElement("h2");

                groupTitle.className =
                    "academy-group-title";

                groupTitle.textContent =
                    section.group;

                checklist.appendChild(
                    groupTitle
                );

                lastGroup = section.group;

            }


            const title =
                document.createElement("h2");

            title.className =
                "academy-section-title";

            title.textContent =
                section.title;


            sectionElement.appendChild(
                title
            );


            if (section.note) {

                const note =
                    document.createElement("div");

                note.className =
                    "academy-section-note";

                note.textContent =
                    section.note;

                sectionElement.appendChild(
                    note
                );

            }


            section.tasks.forEach(
                (taskText) => {

                    const task =
                        createTask(
                            taskText,
                            globalIndex
                        );


                    sectionElement.appendChild(
                        task
                    );


                    globalIndex++;

                }
            );


            checklist.appendChild(
                sectionElement
            );

        }
    );


    updateProgress();

}


// =====================================================
// START NEW SHIFT
// =====================================================

if (resetButton) {

    resetButton.addEventListener(
        "click",
        () => {

            // Полностью очищаем состояние
            savedState = {};

            // Сохраняем пустое состояние
            saveState();

            // Перерисовываем чек-лист
            renderChecklist();

        }
    );

}


// =====================================================
// START
// =====================================================

renderChecklist();
