import type { IUser } from "../../types/types"
import { UserCard } from "../UserCard/UserCard"
import styles from './styles.module.css'

interface Props{
    users: IUser[]
}

export const UsersList = ({users}:Props) => {
    return(
        <div className={styles.container}>
            {users.map((userItem) => (
                <UserCard user={userItem}/>
            ) )}
        </div>
    )
}