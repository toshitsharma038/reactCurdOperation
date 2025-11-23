import { useEffect, useState } from "react";
import "./App.css";
import { EmployeeData } from './EmployeeData.js'


function App() 
{
  const [data,setData] = useState([]);
  const [firstName,setFirstName] = useState('');
  const [lastName,setLastName] = useState('');
  const [age,setAge] = useState(0);
  const [id,setId] = useState(0);


  
  useEffect (() => {
    setData(EmployeeData)
  },[]);

  const handleEdit=(id) =>
  {
    const dt = data.filter(item => item.id == id);
    if( dt !== undefined)
    {
      setId(id);
      setFirstName(dt[0].firstName);
      setLastName(dt[0].lastName);
      setAge(dt[0].age);

    }
  }

    const handleDelete=(id) =>
  {
    if(id>0)
    {
      if(window.confirm("Are you sure to delte the item"));
      const dt = data.filter(item =>item.id !==id);
      setData(dt);
    }
  }


  const handleSave=() =>
  {

  }

  const handleClear=() =>
  {

  }


  return (
        <div className="App">
          <table className="table table-hover">
            <thead>
              <tr>
               <td>Sr.No</td>
               <td>Id</td>
               <td>First Name</td>
               <td>Last Name</td>
               <td>age</td>
               <td>Actions</td>
              </tr>
            </thead>
            <tbody>
              {
                data.map((item,index)=>
                {
                  return(
                    <tr key ={index}>
                      <td>{index+1}</td>
                      <td>{item.id}</td>
                      <td>{item.firstName}</td>
                      <td>{item.lastName}</td>
                      <td>{item.age}</td>
                      <td>
                        <button className="btn btn-primary" onClick={()=>handleEdit(item.id)}>Edit</button>&nbsp;
                        <button className="btn btn-danger" onClick={()=>handleDelete(item.id)} >Delete</button>&nbsp;
                        
                      </td>
                    </tr>
                  )
                })
              }
            </tbody>
          </table>

        <div style ={{display:'flex'}}>
          <div>
            <label> First Name: </label>
            <input type="text" placeholder="Enter First Name" onChange={(e)=>setFirstName(e.target.value)} value={firstName}> 
            </input>
            </div> 
            <div>
            <label>Last Name:</label>
            <input type="text" placeholder="Enter Last Name" onChange={(e)=>setLastName(e.target.value)} value={lastName}>
            </input>
            </div>
            <div>
            <label> Age: </label>
            <input type="number" placeholder="Enter Age" onChange={(e)=>setAge(e.target.value)} value={age}>
            </input>
            </div>
            <div>
                 <button className="btn btn-primary" onClick={()=>handleSave()}>Save</button>&nbsp;
                  <button className="btn btn-danger" onClick={()=>handleClear()} >Clear</button>&nbsp;
            </div>

        </div>
    
        </div>
  )

  }



export default App;
