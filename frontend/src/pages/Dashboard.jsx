import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {

   const [users, setUsers] = useState([]);
   const [EditId,setEditId]=useState(null)
   const[email,setEmail] =useState("")
   const [Name,setName]=useState("")

   const updateUser = async () => {

   try {

      await axios.put(

         `http://localhost:5000/api/users/${editId}`,

         {
            name,
            email
         }

      );

      alert("User updated");

      getUsers();

   } catch (error) {

      console.log(error);

   }

};
   useEffect(() => {

      getUsers();

   }, []);

   const getUsers = async () => {

      try {

         const res = await axios.get(
            "http://localhost:3000/api/users"
         );

         console.log(res.data);

         setUsers(res.data.result);

      } catch (error) {

         console.log(error);

      }

   };

   function logout(){
    localStorage.removeItem("token")
    window.location.href='/login'
   }

   const hundeledit=(user)=>{
      setEditId(user.id)

      setEmail(user.email)
      setName(user.name)
   }
   console.log(users);

   return (
    <>
    <div>

   <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Name"
   />

   <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Email"
   />

   <button onClick={updateUser}>
      Update User
   </button>

</div>
      <table border="1">

   <thead>
      <tr>
         <th>ID</th>
         <th>Name</th>
         <th>Email</th>
         <th>Actions</th>
      </tr>
   </thead>

   <tbody>

      {
         users.map((user) => (

            <tr key={user.id}>

               <td>{user.id}</td>

               <td>{user.name}</td>

               <td>{user.email}</td>

               <td>

                  <button onClick={()=>hundeledit(user)}>Edit</button>

                  <button>Delete</button>

               </td>

            </tr>

         ))
      }

   </tbody>

</table>
<button onClick={logout}>logout</button>
    </>

   );
}