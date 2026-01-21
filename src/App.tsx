import './App.css';
import {useCallback, useState} from "react";
import Task from "./components/Task.tsx";

type Task={
    id: number,
    text: string,
}

const App = () => {
    const [tasks, setTasks] = useState<Task[]>([]);

    console.log(`App rendered`);


    const deleteTask = useCallback((id: number) => {

        setTasks(prev=> prev.filter(task => task.id !== id));
    },[])

    const ediTask = useCallback((id: number, text: string) => {

        setTasks(prev=>
            prev.map(t=>t.id===id ? {...t,text}:t)
        );
    },[])

    const addTask = useCallback (() => {
        setTasks(prev=> [...prev,
            {id:Date.now(), text:'New Task'}]);
    },[])

    return (
        <div className={'field'}>
            <button onClick={addTask} className={'btn new'}>Add task</button>
            {tasks.map((t) => <Task key={t.id} id={t.id} remove={deleteTask} edit={ediTask}>{t.text}</Task>)}
        </div>
    )
}

export default App
