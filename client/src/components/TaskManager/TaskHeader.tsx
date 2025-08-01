export const TaskHeader: React.FC<{ onAdd: () => void }> = ({ onAdd }) => (
  <div className="flex justify-between items-center mb-4">
    <h1 className="text-2xl font-bold text-gray-800">TaskTrackr</h1>
    <button
      onClick={onAdd}
      className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-500 transition-colors"
    >
      Add Task
    </button>
  </div>
);
