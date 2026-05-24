document.addEventListener("DOMContentLoaded", function () {
    const taskInput = document.getElementById("input-task");
    const addTaskButton = document.getElementById("add-task");
    const taskList = document.getElementById("task-list");
    const priorityButtons = document.querySelectorAll('.priority-btn');
    const selectedDate = document.getElementById("selected-date");
    const doneList = document.getElementById("done-list");
    const deleteAllTask = document.getElementById("delete-all-task");
    const deleteAllDone = document.getElementById("delete-all-done");

    priorityButtons.forEach(button => {
        button.addEventListener('click', () => {
                priorityButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        });

    const addTask = (event) => {
        event.preventDefault();
        const taskText = taskInput.value.trim();
        const currentDate =
            new Date().toLocaleDateString(
                "id-ID",
                {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }
            );
        if (!taskText) {
                return;
            }
            const activePriority = document.querySelector(".priority-btn.active");
            const priorityValue = activePriority.value;

            const listTask = document.createElement("li");
            listTask.innerHTML = `
                <div class="check-btn"></div>
                <span class="task-text">${taskText}</span>
                <span class="priority ${priorityValue.toLowerCase()}">
                    ${priorityValue}
                </span>
                <p class="task-date">${currentDate}</p>
                <div class="delete-btn"></div>
            `;
            
            const toggleDeleteAllButtons = () => {
                if(taskList.children.length > 0) {
                    deleteAllTask.style.display = "block";
                }else{
                    deleteAllTask.style.display = "none";
                }

                if(doneList.children.length > 0) {
                    deleteAllDone.style.display = "block";
                }else{
                    deleteAllDone.style.display = "none";
                }
            };

            taskList.appendChild(listTask);
            const deleteButton = listTask.querySelector(".delete-btn");
            deleteButton.addEventListener("click", () => {
                listTask.remove();

                toggleDeleteAllButtons();
            })
            const checkButton = listTask.querySelector(".check-btn");
            checkButton.addEventListener("click", () => {
                listTask.classList.toggle("checked");
                if(listTask.classList.contains("checked")) {
                    doneList.appendChild(listTask);
                    toggleDeleteAllButtons();
                }else{
                    taskList.appendChild(listTask);
                }
                    toggleDeleteAllButtons();

            });

            deleteAllTask.addEventListener("click", () => {
            taskList.innerHTML = "";
            toggleDeleteAllButtons();
        });
            deleteAllDone.addEventListener("click", () => {
            doneList.innerHTML = "";
            toggleDeleteAllButtons();
        });

            toggleDeleteAllButtons();
            taskInput.value = "";
            selectedDate.classList.remove("show");
            selectedDate.textContent = "";
            console.log(taskText, dateValue, priorityValue);
        };

        addTaskButton.addEventListener("click", addTask);
        taskInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                addTask(e);
            }
        })
    });

