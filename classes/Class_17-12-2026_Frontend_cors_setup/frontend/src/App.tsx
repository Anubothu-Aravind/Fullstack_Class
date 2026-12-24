import { useState } from 'react';
import axios from 'axios';
interface Employee {    
    eno: number,    
    ename: string
}

function App() {
    const [eno, setEno] = useState('');
    const [ename, setEname] = useState('');
    const [employees, setEmployees] = useState<Employee[]>([]);

    // INSERT EMPLOYEE
    async function insertEmployee() {
        const emp: Employee = {
            eno: Number(eno),
            ename: ename
        };
        const response = await axios.post('http://localhost:9999/insertemp',emp);
        console.log(response.data);
        setEno('');
        setEname('');
        getAllEmployees();
    }

    // RETRIEVE ALL EMPLOYEES
    async function getAllEmployees() {
        const response = await axios.get('http://localhost:9999/getall');
        setEmployees(response.data);
    }
    
    // EDIT EMPLOYEE
    function editEmployee(emp: Employee) {
        setEno(String(emp.eno));
        setEname(emp.ename);
    }
    // UPDATE EMPLOYEE
    async function updateEmployee() {
        const response = await axios.put(`http://localhost:9999/update/${eno}`,{ ename: ename });
        console.log(response.data);
        setEno('');
        setEname('');
        getAllEmployees();
    }
    // DELETE EMPLOYEE
    async function deleteEmployee(eno: number) {
        const response = await axios.delete(`http://localhost:9999/delete/${eno}`);
        console.log(response.data);
        getAllEmployees();
    }
    return (
        <div>
            <h2>Employee Registration</h2>
            <label>Employee Number</label>
            <input type="number" value={eno}  onChange={(e) => setEno(e.target.value)} />
            <br /><br />
            <label>Employee Name</label>
            <input type="text"  value={ename} onChange={(e) => setEname(e.target.value)}
            />
            <br /><br />
            <button onClick={insertEmployee}> Save</button>
            <button onClick={updateEmployee}>Update</button>
           <br /><br />
            <button onClick={getAllEmployees}>Get All Employees</button>
            <h2>Employee Details</h2>
            { <table border={3} align='center'>
                <thead>
                    <tr>
                        <th>Employee Number</th>
                        <th>Employee Name</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((emp) => (
                        <tr key={emp.eno}>
                            <td>{emp.eno}</td>
                            <td>{emp.ename}</td>
                            <td>
                                <button onClick={() => editEmployee(emp)}>
                                    Edit
                                </button>
                                <button onClick={() => deleteEmployee(emp.eno)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table> }
        </div>
    );
}
export default App;