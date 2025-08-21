import { useUserContext } from "@/contexts/userContext"
import { MessageBox } from "./MessageBox"
import { useState } from "react";


export const ChatBox = () => {

    const userCtx = useUserContext();

    const [userMessage, setUserMessage] = useState("");
    const [botMessage, setBotMessage] = useState("");

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>, user: string) => {
        if (event.key === 'Enter') {
            if(user === "Bot"){
                userCtx?.dispatch({
                    type: "add",
                    payload: {
                        author: "Bot",
                        message: botMessage
                    }
                })

                setBotMessage("");
            }else{
                userCtx?.dispatch({
                    type: "add",
                    payload: {
                        author: userCtx?.user,
                        message: userMessage
                    }
                })

                setUserMessage("");
            }
        }
    }

    return(
        <div className="w-100 h-120 border border-gray-500 rounded-md">
            <div className="h-99 p-2">
                <MessageBox />
            </div>
            <div className="w-full flex flex-col">
                <input 
                    className="outline-none p-2 border-t border-gray-500" 
                    type="text" 
                    placeholder={`${userCtx?.user}, digite uma mensagem (e aperte enter)`} 
                    value={userMessage}
                    onChange={e => setUserMessage(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, "user")}
                />
                <input 
                    className="outline-none p-2 border-t border-gray-500" 
                    type="text" 
                    placeholder="bot, digite uma mensagem (e aperte enter)"
                    value={botMessage}
                    onChange={e => setBotMessage(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e, "Bot")}
                />
            </div>
        </div>
    )
}