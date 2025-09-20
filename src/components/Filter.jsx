import React from "react";
import { Input } from "../styles/Filter";

export class Filter extends React.Component {
  render() {
    return (
      <Input
        type="text"
        placeholder="Фільтр задач"
        value={this.props.value}
        onChange={this.props.onChange}
      />
    );
  }
}
