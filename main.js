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

  // Тут мне захотелось чтобы ID после удаления шли попорядку
  todos.forEach((todo, index) => {
    todo[todoKeys.id] = index + 1;
  });

  return todos;
}
