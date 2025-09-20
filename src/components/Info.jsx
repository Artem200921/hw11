import React from "react";
import { InfoBlock } from "../styles/Info";

export class Info extends React.Component {
  render() {
    console.log(
      this.props.info.todos.filter((t) => t.completed === true).length
    );
    return (
      <InfoBlock>
        <p>Всього: {this.props.info.todos.length}</p>
        <p>
          Виконані:{" "}
          {this.props.info.todos.filter((t) => t.completed === true).length}
        </p>
      </InfoBlock>
    );
  }
}
