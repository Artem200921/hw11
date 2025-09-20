import React from "react";
import { Form } from "../styles/TodoEditor";

export class TodoEditor extends React.Component {
  state = {
    textValue: "",
  };

  render() {
    return (
      <>
        <Form action="" onSubmit={this.props.submit}>
          <input type="text" name="text" />
          <button type="submit">Create</button>
        </Form>
      </>
    );
  }
}
