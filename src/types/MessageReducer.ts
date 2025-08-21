type AddAction = {
    type: "add",
    payload: {
        author: string,
        message: string
    }
}

export type MessageActions = AddAction;