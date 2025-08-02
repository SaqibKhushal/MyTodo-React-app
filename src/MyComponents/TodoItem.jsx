import "../App.css";

const TodoItem = ({ todo, onDelete }) => {
  return (
    <div className="button">
      <div className="title"><b>{todo.title}</b></div>
      <div className="desc">{todo.desc}</div>
      <button className="btn" onClick={() => onDelete(todo)}>
        Done
      </button>
    </div>
  );
};

export default TodoItem;
