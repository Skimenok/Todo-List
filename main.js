"use strict";

const todoKeys = {
  id: "id",
  text: "text",
  is_completed: "is_completed",
};

let todos = [];

const errTodoNotFound = (todoID) => `Todo with id ${todoID} not found`;

function createNewIDforTodo(todos) {
  return (
    todos.reduce((maxID, todo) => Math.max(maxID, todo[todoKeys.id]), 0) + 1
  );
}

function createTodo(todos, text) {
  const todo = {
    [todoKeys.id]: createNewIDforTodo(todos),
    [todoKeys.text]: text,
    [todoKeys.is_completed]: false,
  };
  todos.push(todo);
  return todo;
}

function completedTodoByID(todos, ID) {
  const todo = todos.find((todo) => todo[todoKeys.id] == ID);
  if (todo === undefined) {
    console.error(errTodoNotFound(ID));
    return null;
  }
  todo[todoKeys.is_completed] = !todo[todoKeys.is_completed];
  return todo;
}

function deleteTodoByID(todos, ID) {
  const todoIndexDelete = todos.findIndex((todo) => todo[todoKeys.id] == ID);
  if (todoIndexDelete === -1) {
    console.error(errTodoNotFound(ID));
    return todos;
  }
  todos.splice(todoIndexDelete, 1);

  todos.forEach((todo, index) => {
    todo[todoKeys.id] = index + 1;
  });

  return todos;
}

const form = document.querySelector(".form"),
  input = document.querySelector(".input"),
  todosContainer = document.querySelector(".todos");

// функция для создания HTML-разметки задачи
function createTodoElement(todo) {
  const li = document.createElement("li");
  li.className = "todo";
  li.dataset.id = todo[todoKeys.id]; // сохраняем ID в атрибуте

  li.innerHTML = `
    <div class="todo-text">${todo[todoKeys.text]}</div>
    <div class="todo-actions">
      <button class="button-complete button">&#10004;</button>
      <button class="button-delete button">&#10006;</button>
    </div>
  `;

  // кнопка "Выполнено"
  li.querySelector(".button-complete").addEventListener("click", () => {
    completedTodoByID(todos, todo[todoKeys.id]);
    li.classList.toggle("completed");
  });

  // кнопка "Удалить"
  li.querySelector(".button-delete").addEventListener("click", () => {
    deleteTodoByID(todos, todo[todoKeys.id]);
    li.remove();
  });

  return li;
}

// обработчик создания новой задачи
function handleCreateTodo(e) {
  e.preventDefault();

  const text = input.value;

  const todo = createTodo(todos, text);
  const todoElement = createTodoElement(todo);
  todosContainer.appendChild(todoElement);

  input.value = "";
}

// привязываем обработчик к форме
form.addEventListener("submit", handleCreateTodo);

// При помощи метода querySelector получаем элементы .form, .input и .todos
// Создаем функцию createTodoElement(text), которая будет создавать todo в виде разметки
// Создаем функцию handleCreateTodo(todos, text), которая будет вызывать createTodo и createTodoElement
