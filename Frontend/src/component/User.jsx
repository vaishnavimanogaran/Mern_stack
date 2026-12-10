import React, { useState, useEffect } from 'react';
import axios from 'axios';

const User = () => {

    const [users, setUsers] = useState([]);

    const fetchData = async () => {
        try {
            const res = await axios.get(
                "https://jsonplaceholder.typicode.com/users"
            );

            setUsers(res.data);
        }
        catch (error) {
            console.log("Error fetching data:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div>
            <h2>User Details</h2>

            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        Name: {user.name}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default User;