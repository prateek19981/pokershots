export const createChatData = (data = {}, sender) => {
  const chatData = {
    data: data?.records?.length > 0 ? data.records : data?.data || [],
    sender: sender,
    type: data.display_type || data.type || '',
    title: data.title || '',
    ...data
  }
  return chatData
}