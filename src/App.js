import React from "react";
import { TodoEditor } from "./components/TodoEditor";
import { TodoList } from "./components/TodoList";
import { Filter } from "./components/Filter";
import { Info } from "./components/Info";
import todo from "./data/todo.json";

class App extends React.Component {
  state = {
    todos: todo,
    filter: "",
  };

  componentDidUpdate(prevProps, prevState) {
    if (this.state.todos !== prevState.todos) {
      console.log("updated todos");
      console.log("prevState.todos", prevState.todos);
      console.log("this.state.todos", this.state.todos);
    }
  }

  onToggle = (id) => {
    this.setState(({}) => {
      const index = this.state.todos.findIndex((t) => t.id === id);
      const oldTodo = this.state.todos[index];
      const newTodo = { ...oldTodo, completed: !oldTodo.completed };
      return {
        todos: [
          ...this.state.todos.slice(0, index),
          newTodo,
          ...this.state.todos.slice(index + 1),
        ],
      };
    });
  };

  deleteTask = (id) => {
    console.log(id);
    this.setState((prevState) => ({
      todos: prevState.todos.filter((tod) => tod.id != id),
    }));
  };

  submit = (e) => {
    e.preventDefault();
    const text = e.target.elements.text.value;
    e.target.reset();
    if (text.trim() === "") {
      return alert("Enter your task");
    } else {
      const newTodo = {
        id: `id-${Math.random()}`,
        text: text,
        completed: false,
      };
      this.setState((prevState) => ({
        todos: [...prevState.todos, newTodo],
      }));
    }
  };

  onFilterChange = (e) => {
    this.setState({ filter: e.target.value });
  };

  getFilteredTodos = () => {
    const { todos, filter } = this.state;
    if (!filter.trim()) return todos;
    return todos.filter((todo) =>
      todo.text.toLowerCase().includes(filter.toLowerCase())
    );
  };

  render() {
    return (
      <>
        <Info info={this.state} />
        <TodoEditor submit={this.submit} />
        <Filter value={this.state.filter} onChange={this.onFilterChange} />
        <TodoList
          todo={this.getFilteredTodos()}
          onToggle={this.onToggle}
          delete={this.deleteTask}
        />
      </>
    );
  }
}

export default App;
