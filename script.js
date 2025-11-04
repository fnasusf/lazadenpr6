function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    // Перевірка на порожнє поле
    if (taskText === "") {
        alert("Будь ласка, введіть завдання!");
        return;
    }

    // Створення нового елемента списку
    const li = document.createElement("li");
    li.textContent = taskText;

    // Кнопка "Complete"
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.classList.add("complete-btn");
    completeBtn.onclick = function() {
        li.classList.toggle("completed");
    };

    // Кнопка "Remove"
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");
    removeBtn.onclick = function() {
        li.remove();
    };

    // Додаємо кнопки до елемента списку
    const buttonContainer = document.createElement("div");
    buttonContainer.appendChild(completeBtn);
    buttonContainer.appendChild(removeBtn);

    li.appendChild(buttonContainer);

    // Додаємо нове завдання до списку
    document.getElementById("taskList").appendChild(li);

    // Очищаємо поле вводу
    input.value = "";
}