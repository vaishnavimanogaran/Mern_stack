import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

import { Card, CardAction, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import React, { useState } from 'react';

const TodoApi = () => {
    const [todos, setTodos] = useState([
        {
            task:"Reading",
            completed: false
        },
        {
            id:2,
            task:"Writing",
            completed: true
        }
    ]);
    const [task, setTask] = useState('');
    const [editing, setEditing] = useState(false);
    const handleChange = (e) => {
        setTask(e.target.value);
    }

    const handleEdit = (todo) => {
        setTask(todo.task);
        setEditing(todo.id);
    }

    const handleDelete = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    }

    const handleAddorEdit = (e) => {
        e.preventDefault();
        if (editing) {
            setTodos(todos.map((todo) => (
                todo.id === editing ? { ...todo, task:task } : todo
            )));
        } 
        else {
            setTodos([...todos, {
                id: Date.now(),
                task:task,
                completed: false }]);
        }
        setEditing(false);
        setTask("");
    }
    const handleCompleted = (id)=>{
        setTodos(todos.map((todo) => (
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )))
    }
    return (
        <div>
            <form>
                <Label>Task: </Label>
                <Input type="text" placeholder="Enter your task" name="task" value={task} onChange={(e) => handleChange(e)} />
                <Button variant='destructive' onClick={(e) => handleAddorEdit(e)}>
                    {editing ? "Update" : 'Add'}
                </Button>
            </form>
            {todos.map((todo) => (
                <Card key={todo.id} >
                    <CardHeader>
                        <CardTitle>
                            <span>{todo.task}</span>
                        <CardAction>   
                            <Button onClick={() => handleCompleted(todo.id)}>
                                {todo.completed ? "Inprogress" : "Completed"}
                            </Button>
                            </CardAction> 
                        </CardTitle>

                    </CardHeader>
                    <CardContent>
                     <Button variant='outline' onClick ={() => handleEdit(todo)}>✏️</Button>
                     <Button variant='destructive' onClick ={() => handleDelete(todo.id)}>🗑️</Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

export default TodoApi;