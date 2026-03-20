
// Load todos when page starts
document.addEventListener('DOMContentLoaded', loadTodos);

// Load all todos from the server
async function loadTodos() {
    try {
        const response = await fetch('/api/todos');
        const todos = await response.json();
        
        const todoList = document.getElementById('todoList');
        todoList.innerHTML = '';
        
        todos.forEach(todo => renderTodo(todo));
    } catch (error) {
        console.error('Error loading todos:', error);
    }
}

// Render a single todo item
function renderTodo(todo) {
    const todoList = document.getElementById('todoList');
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.innerText = todo.text;

    const editBtn = document.createElement('button');
    editBtn.innerText = 'Update';
    editBtn.className = 'edit';
    editBtn.onclick = () => editTodo(todo.id, span.innerText);

    const delBtn = document.createElement('button');
    delBtn.innerText = 'Delete';
    delBtn.className = 'delete';
    delBtn.onclick = () => deleteTodo(todo.id, li);

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);

    todoList.appendChild(li);
}

// Add a new todo
async function addTodo() {
    const input = document.getElementById('todoInput');
    const value = input.value.trim();

    if (value === '') return;

    try {
        const response = await fetch('/api/todos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: value })
        });

        if (response.ok) {
            const newTodo = await response.json();
            renderTodo(newTodo);
            input.value = '';
        } else {
            alert('Error adding todo');
        }
    } catch (error) {
        console.error('Error adding todo:', error);
    }
}

// Edit a todo
async function editTodo(id, currentText) {
    const newText = prompt('Update task', currentText);
    
    if (newText === null || newText.trim() === '') return;

    try {
        const response = await fetch(`/api/todos/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: newText })
        });

        if (response.ok) {
            loadTodos();
        } else {
            alert('Error updating todo');
        }
    } catch (error) {
        console.error('Error updating todo:', error);
    }
}

// Delete a todo
async function deleteTodo(id, liElement) {
    try {
        const response = await fetch(`/api/todos/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            liElement.remove();
        } else {
            alert('Error deleting todo');
        }
    } catch (error) {
        console.error('Error deleting todo:', error);
    }
}