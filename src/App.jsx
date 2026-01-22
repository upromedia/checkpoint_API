import { useEffect,useState} from 'react'
import './App.css'
import UserCard from './components/UserCard'
import AddUser from './components/AddUser.jsx'
import axios from 'axios'

function App() {
  
  const [users,setUsers]=useState([])
  const [err,setErr]=useState('')
  const[loading,setLoading] = useState(true)

  const addUser =(user)=> setUsers([...users,user])
  const deleteUser = id => setUsers(users.filter(u=> u.id !=id))
  
  useEffect(()=>{
    axios.get('http://localhost:3000/users')
    .then((res)=>setUsers(res.data))
    .catch(err=> setErr('error occured:'+ err))
    .finally(()=> setLoading(false))
  },[])

  if(loading) return <p className='text-2xl p-3 bg-violet-400 border border-violet-800 m-3 rounded-2xl'>Loading...</p>

  if(err) return <p className='text-2xl p-3 bg-red-300 border border-red-800 m-3 rounded-2xl'>{err}</p>

  return (
    <>
      <AddUser addUser={addUser}/>
      <div className='flex flex-col items-center min-h-screen p-3 gap-3'>
        {users.map(u=> <UserCard user={u} deleteUser={deleteUser} key={u.id}/> )
          }
      </div>
    </>
  )
}

export default App
