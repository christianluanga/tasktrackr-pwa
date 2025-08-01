import { Toaster } from "sonner";
import TaskManager from "./components/TaskManager/TaskManager";
import "./App.css";

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        richColors
        closeButton={false}
        className="z-50"
        visibleToasts={1}
      />
      <TaskManager />
    </>
  );
}

export default App;
