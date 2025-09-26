const todoForm = document.getElementById('form');
const todoInput = document.getElementById('todo-input');
const todoListUL = document.getElementById('todo-list');

function getTodosFromStorage() {
    const todosString = localStorage.getItem("todos");
    try {
        return todosString ? JSON.parse(todosString) : [];
    } catch (e) {
        console.error("Eroare parsare localStorage todos:", e);
        return [];
    }
}

let allTodos = getTodosFromStorage();

updateTodoList();

todoForm.addEventListener("submit", function(e){
    e.preventDefault();
    addTodo();
});

function addTodo(){
    const todoText = todoInput.value.trim();
    if(todoText.length > 0){
        allTodos.push(todoText);
        updateTodoList();
        todoInput.value = "";
        saveTodos();
    }
}

function updateTodoList(){
    todoListUL.innerHTML = "";
    allTodos.forEach((todo, todoIndex) => {
        const todoItem = createTodoItem(todo, todoIndex);
        todoListUL.append(todoItem);
    });
}

function createTodoItem(todo, todoIndex){
    const todoId = "todo-" + todoIndex;
    const todoLi = document.createElement("li");
    todoLi.className = "todo";

    todoLi.innerHTML = `
        <input type="checkbox" id="${todoId}">
        <label for="${todoId}" class="custom-checkbox">
            <img src="Icons/check_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg" alt="">
        </label>
        <label for="${todoId}" class="todo-text">
            ${todo}
        </label>
        <button class="delete-button">
            <img src="Icons/delete_24dp_4A4D57_FILL0_wght400_GRAD0_opsz24.svg" alt="">
        </button>
    `;

    const deleteBtn = todoLi.querySelector(".delete-button");
    deleteBtn.addEventListener("click", () => {
        allTodos.splice(todoIndex, 1);
        updateTodoList();
        saveTodos();
    });

    return todoLi;
}

function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(allTodos));
}
