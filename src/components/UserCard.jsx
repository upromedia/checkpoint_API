import axios from "axios"
const UserCard =({user,deleteUser})=>{

    const handleDelete = async()=>{
        try{
            await axios.delete(`http://localhost:3000/users/${user.id}`)
            deleteUser(user.id)
        }catch(err){
            console.error(err)
        }
    }
    return(
        <div className=" relative w-sm p-3 rounded border-gray-800 border bg-gray-200 flex flex-col gap-2 text-lg">
            <p className="text-2xl">{user.name}</p>
            <p>{user.email}</p>
            <p className="text-blue-800">{user.phone}</p>
            <button onClick={handleDelete} className="absolute button-1 right-1 text-xl p-2 rounded-full hover:bg-red-500">🗑️</button>
        </div>
    )
}
export default UserCard