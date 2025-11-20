import { ChangeEventHandler, useState } from 'react';

export type TodoItem = {
  id: number;
  label: string;
  completed: boolean;
};

interface ToDoProps {
  initialTask: TodoItem[]; // 'initialTask' is the key that holds the array
}

const ToDO = ({ initialTask = [] }: ToDoProps) => {
  const [task, setTask] = useState(initialTask);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    setTask(
      task.concat({
        id: newTask.trim(),
        label: newTask.trim(),
      })
    );
    setNewTask('');
  };
  const deleteTask = () => {};
  return (
    <div>
      <div>
        <input
          type="text"
          aria-label="task input"
          placeholder="Enter the task"
          name="task-input"
          onChange={(e) => {
            setNewTask(e.target.value);
          }}
        />
      </div>

      <div>
        <button onClick={addTask} disabled={!newTask.length}>
          Add Task
        </button>
        <ul>
          {task.length &&
            task.map(({ id, label, completed }: TodoItem) => {
              return (
                <li key={id}>
                  <span>{label}</span>
                  <span>{completed}</span>
                  <button onClick={deleteTask}> delete</button>
                </li>
              );
            })}
        </ul>
      </div>
    </div>
  );
};

export default ToDO;
