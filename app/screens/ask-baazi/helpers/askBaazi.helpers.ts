export const createChatData = (data, sender) => {
  const chatData = {
    data: data.records,
    sender: sender,
    type: data.display_type,
    title: data.title
  }
  return chatData
}