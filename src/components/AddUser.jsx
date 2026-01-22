import { useRef } from "react"
import axios from "axios"

const AddUser = ({addUser}) => {

    const nameRef = useRef()
    const emailRef = useRef()
    const phoneRef = useRef()

    const handleSubmit = async(e) => {
        e.preventDefault()
        if(!nameRef.current.value){
            nameRef.current.classList.add('border','border-red-700')
        } else {
            nameRef.current.classList.remove('border','border-red-700')
        }
        if(!emailRef.current.value){
            emailRef.current.classList.add('border','border-red-700')
        } else {
            emailRef.current.classList.remove('border','border-red-700')
        }
        if(!phoneRef.current.value){
            phoneRef.current.classList.add('border','border-red-700')
        } else {
            phoneRef.current.classList.remove('border','border-red-700')
        }

        const newUser = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            phone: phoneRef.current.value
        }

        const res = await axios.post('http://localhost:3000/users',newUser)
        addUser(res.data)

        nameRef.current.value = ''
        emailRef.current.value = ''
        phoneRef.current.value = ''
        
    }

    return(
        <div className="flex p-6 justify-center items-center">
            <form className="flex w-70 items-center justify-center h-70 flex-col gap-2 p-2 border rounded-xl border-gray-400 text-lg">
                <input className="border border-gray-400 p-1 rounded" type="text" placeholder="username" ref={nameRef}/>
                <input className="border border-gray-400 p-1 rounded" type="email" placeholder="email" ref={emailRef} />
                <input className="border border-gray-400 p-1 rounded" type="number" placeholder="phone" ref={phoneRef}/>
                <input onClick={handleSubmit} type="submit" placeholder="Create user" className="border border-emerald-700 p-1 bg-emerald-300 hover:bg-emerald-500 transition duration-300 mt-2 rounded-xl"/>
            </form>
        </div>
    )}
export default AddUser