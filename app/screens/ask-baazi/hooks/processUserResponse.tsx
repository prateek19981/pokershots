export const processUserResponse = (data) => {
    const makeBubble = useMakeMessageBubble(data)
    const handleChatClick = (event) => {
        if (event.intent === 'select_hand_date') {
            const apiRes = processData(event.data)
        }

        switch (data.intent) {
            case 'GET_SESSION_LIST':
                const bubble = makeBubble(apiRes)
                return bubble
        }
    }

    return { handleChatClick }
}