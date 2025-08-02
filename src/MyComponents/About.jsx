export const About = () => {
  return (
    <div className="about">
      <b>📝 About This Todo App</b>
      <p>
        This Todo App is a simple, lightweight task manager built with React. It
        helps users organize their daily activities efficiently by allowing them
        to:
      </p>
      <ul>
        <li>✅ Add new tasks with a title and description</li>
        <li>✅ View a list of all added todos</li>
        <li>✅ Delete tasks when they're completed</li>
        <li>✅ Automatically save todos in the browser using localStorage</li>
      </ul>
      <p>
        It features a clean and intuitive interface and is built using modern
        React features such as:
      </p>
      <ul>
        <li>🔁 Functional Components</li>
        <li>🎣 React Hooks (useState, useEffect)</li>
        <li>🚦 React Router for multiple pages</li>
        <li>💾 Persistent data with localStorage</li>
        <li>💡 Responsive design for all devices (planned or implemented)</li>
      </ul>
    </div>
  );
};
