export const useMakeMessageBubble = ({ data, type, intent, sender }) => {
    const makeBubble = () => {
        switch (intent) {
            case 'analyze_hand_date_selection':
                return {
                    data: [],
                    sender: '',
                    type: ''
                }
        }
    }
    return { makeBubble }

}