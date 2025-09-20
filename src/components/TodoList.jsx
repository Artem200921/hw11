import React from "react";
import { List } from "../styles/TodoList";

export class TodoList extends React.Component {
  render() {
    console.log(this.props.todo);
    return (
      <>
        <List>
          {this.props.todo.map((e) => (
            <li key={e.id}>
              <label>
                <input
                  type="checkbox"
                  checked={e.completed}
                  onChange={() => this.props.onToggle(e.id)}
                />
                <span>{e.text}</span>
              </label>
              <button onClick={() => this.props.delete(e.id)} type="button">
                Delete
              </button>
            </li>
          ))}
        </List>
      </>
    );
  }
}
