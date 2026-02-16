import { useState } from "react"
import { UsersList } from "./components/UsersList/UsersList"
import type { IUser } from "./types/types"
import { UserForm } from "./components/UserForm/UserForm"

function App() {

const [users, setUsers] = useState<IUser[]>([])
const addUser = (user: IUser) => {
  setUsers(prev => [...prev, user])
}
  return (
    <div>
      <UserForm onSubmit={addUser}/>
      <UsersList users={users}/>
    </div>
  )
}

export default App
