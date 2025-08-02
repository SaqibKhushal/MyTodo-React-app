import { useState } from "react";
import "../App.css";

export default function AddTodo(props) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !desc) {
      alert("Title or Description can't be blank");
    } else {
      props.addTodo(title, desc);
      setTitle("");
      setDesc("");
    }
  };

  return (
    <div className="form1">
      <h3 className="he">Add Todo</h3>
      <form className="form" onSubmit={submit}>
        <label htmlFor="title" className="t1">Todo Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          id="title"
          className="inputs"
        />
        <label htmlFor="desc" className="t">Todo Description</label>
        <input
          type="text"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          id="desc"
          className="inputs"
        />
        <button className="btnF">Add Task</button>
      </form>
    </div>
  );
}
