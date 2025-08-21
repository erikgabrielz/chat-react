import { MessageActions } from "@/types/MessageReducer"
import { messageType } from "@/types/messageType"

export const chatReducer = (messages: messageType[], action: MessageActions) => {
    //receber a lista, executar alguma ação
    //ação executada e a carga (conteúdo);
    
    
    switch(action.type){
        case 'add':
            return [
                ...messages, {
                    id: messages.length,
                    author: action.payload.author,
                    message: action.payload.message
                }
            ]

        default:
            return messages;
    }
}