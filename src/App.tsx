import './App.css';
import {useCallback, useState} from "react";
import Task from "./components/Task.tsx";

const App = () => {
    const [tasks, setTasks] = useState<string[]>([]);

    console.log(`App rendered`);


    const deleteTask = useCallback((index: number) => {

        setTasks(prev=> {
            const newTasks = [...prev];
            newTasks.splice(index, 1);
            return newTasks;
            });
    },[])

    const ediTask = useCallback((index: number, text: string) => {

        setTasks(prev=> {
            const newTasks = [...prev];
            newTasks[index] = text;
            return newTasks;
        });
    },[])

    const addTask = useCallback (() => {
        setTasks(prev=> [...prev,'New Task']);
    },[])

    return (
        <div className={'field'}>
            <button onClick={addTask} className={'btn new'}>Add task</button>
            {tasks.map((t, i) => <Task key={i + 1} index={i} remove={deleteTask} edit={ediTask}>{t}</Task>)}
        </div>
    )
}

export default App
