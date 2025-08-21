import { useUserContext } from "@/contexts/userContext";
import { useState } from "react";
import { ChatBox } from "./ChatBox";

export const HomePage = () => {

    const userCtx = useUserContext();

    const [nameInput, setNameInput] = useState("");

    const handleChangeName = () => {
        if(nameInput !== ""){
            userCtx?.setUser(nameInput)
        }
    }

    return (
        <div>
            {userCtx?.user === "" && 
                <div className="mt-10">
                    <p className="text-1xl mb-3">Qual o seu nome?</p>
                    <input 
                        className="border border-gray-500 p-3 w-100 rounded-md outline-none"
                        value={nameInput}
                        onChange={e => setNameInput(e.target.value)}
                    />

                    <button
                        className="border border-gray-500 p-3 ml-1 rounded-md cursor-pointer"
                        onClick={handleChangeName}
                    >Iniciar chat
                    </button>
                </div>
            }
            {userCtx?.user !== "" &&
                <ChatBox />
            }
        </div>
    );
}