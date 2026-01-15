import logo from './logo.svg';
import './App.css';
import React,{useEffect, useState} from 'react'
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore";
import { db, auth} from "./firebase.js";
function App() {
  const [people, setPeople] = useState([]);
  const [names, setNames] = useState([]);
  const [id, setId] = useState([]);
  const [phones, setPhones] = useState([]);
  const [searchName, setSearchName] = useState("");
   useEffect(() => {
      
      // User is signed in
     const q =query(collection(db, "users"), where("name", "==",searchName));
      const querySnapshot =  getDocs(q);
      querySnapshot.then((snapshot)=>{
        snapshot.forEach((doc) => {
          setId(doc.data().id);
          setNames(doc.data().name);
          setPhones(doc.data().phone);
         people.push({id:doc.data().id, name:doc.data().name, phone:doc.data().phone});
         setPeople(people);

        });

   
  });
      
   
    
    
  })

  return (
    <div className="App">
      <input type="search" placeholder="search" onChange={(e)=>setSearchName(e.target.value)}/>
     <br/>
        <ul className='list-group mb-4'>
        {people.map(person =>(
            <li key={person.id} className='list-group-item'>
              <br/>
                <h4 >{person.id} | {person.name}</h4>
                <p>{person.phone}</p>
            </li>
        ))}

    </ul>
    </div>
  );
}

export default App;
