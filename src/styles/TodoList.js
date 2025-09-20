import styled from "styled-components";

export const List = styled.ul`
  list-style: none;
  padding: 0;
  li {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
    label {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    input[type="checkbox"]:checked + span {
      text-decoration: line-through;
      color: #888;
    }
  }
  input[type="checkbox"] {
    accent-color: #1976d2;
  }
  button {
    background: #e53935;
    color: #fff;
    border: none;
    border-radius: 4px;
    padding: 4px 12px;
    cursor: pointer;
  }
`;
