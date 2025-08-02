import TodoItem from "./TodoItem";

export default function Todos({ todos, onDelete }) {
  if (!todos.length) {
    return <div className="noTodos">No Todos to Display!</div>;
  }

  return (
    <div className="Todos">
      {todos.map((todo) => (
        <TodoItem todo={todo} key={todo.sno} onDelete={onDelete} />
      ))}
    </div>
  );
}
