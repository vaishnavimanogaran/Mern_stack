import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TodoApi = () => {
    const [todos, setTodos] = useState([]);    
    const [task, setTask] = useState('');
    const [editing, setEditing] = useState(false);

    const API = 'https://mern-stack-jr5i.onrender.com/todo/';
    useEffect( () => {
        fetchApi();
    }, []);
    const fetchApi = async () => {
          const response = await axios.get(API,{
            withCredentials : true
          });
          console.log(response)
          setTodos(response.data);
    }
    const handleChange = (e) => {
        setTask(e.target.value);
    }

    const handleEdit = (todo) => {
        setTask(todo.task);
        setEditing(todo._id);
    }

    const handleDelete = async (id) => {
        await axios.delete(`${API}${id}`,{
            withCredentials : true
        });
       fetchApi();
    }

    const handleAddorEdit = async (e) => {
        e.preventDefault();
        if (editing) {
            await axios.put(`${API}${editing}`, { task},{
            withCredentials : true
        });
        } 
        else {
            await axios.post(`${API}`, { task },{
            withCredentials : true
        });
        }
        fetchApi();
        setEditing(false);
        setTask("");
    }
    const handleCompleted = async (todo)=>{
       await axios.put(`${API}${todo._id}`,{completed: !todo.completed },{
            withCredentials : true
        });
       fetchApi();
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
                <Card key={todo._id} >
                    <CardHeader>
                        <CardTitle>
                            <span>{todo.task}</span>
                        <CardAction>   
                            <Button onClick={() => handleCompleted(todo)}>
                                {todo.completed ? "Inprogress" : "Completed"}
                            </Button>
                            </CardAction> 
                        </CardTitle>

                    </CardHeader>
                    <CardContent>
                     <Button variant='outline' onClick ={() => handleEdit(todo)}>✏️</Button>
                     <Button variant='destructive' onClick ={() => handleDelete(todo._id)}>🗑️</Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

export default TodoApi;
