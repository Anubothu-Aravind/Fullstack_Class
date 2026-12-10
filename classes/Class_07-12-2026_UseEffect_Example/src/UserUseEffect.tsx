import { useState, useEffect } from 'react';
import axios from 'axios';
interface UserData {
    id: number;
    name: string;
    email: string;
}
function UserUseEffect() {
    const [data, setData] = useState<UserData[]>([]);
    // useEffect executes when the component loads
    useEffect(() => {
        axios.get<UserData[]>("https://jsonplaceholder.typicode.com/users")
            .then(response => {
                setData(response.data);
            })
            .catch(error => {
                console.log(error);
            });
    }, []);

    return (
        <div>
            <h1>User Details</h1>

            {
                data.map((user) => (
                    <div key={user.id}>
                        <h2>{user.name}</h2>
                        <h2>{user.id}</h2>
                        <p>{user.email}</p>
                    </div>
                ))
            }
        </div>
    );
}

export default UserUseEffect;
//create a tsx file UserUseEffect.tsx, and copy your User.tsx file