import { chatReducer } from "@/reducers/chatReducer"
import { MessageActions } from "@/types/MessageReducer"
import { messageType } from "@/types/messageType"
import { Dispatch, ReactNode, createContext, useContext, useReducer, useState } from "react"

type Props = {
    children: ReactNode
}

type userContext = {
    user: string,
    setUser: (name: string) => void
    messages: messageType[],
    dispatch: Dispatch<MessageActions>
}

const userContext = createContext<userContext | null>(null)

export const UserProvider = ({children}: Props) => {

    const [user, setUser] = useState("");
    const [messages, dispatch] = useReducer(chatReducer, [])


    return (
        <userContext.Provider value={{user, setUser, messages, dispatch}}>
            {children}
        </userContext.Provider>
    );
}

export const useUserContext = () => useContext(userContext);