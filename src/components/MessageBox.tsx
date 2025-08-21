import { useUserContext } from "@/contexts/userContext";

export const MessageBox = () => {
    
    const userCtx = useUserContext();

    return (
        <div className="flex flex-col">

            {
                userCtx?.messages.map(item => (
                    <div key={item.id} className={`w-fit p-2 bg-gray-500 m-1 rounded-md
                        ${item.author == "Bot" ? "self-start" : "self-end"}
                    `}>
                        <div className="text-1xl font-bold ">{item.author}</div>
                        <div className="text-sm">{item.message}</div>
                    </div>
                ))
            }
        </div>
    );
}