// get card value
export const modifyCardsValue = (cards) => {
    const cardRanks = [null, '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
    return cards.map((card) => {
      if (card === 'folded') return card
      const [suit, rank] = card.split('_')
      const suitValue = suit.substr(0, 1).toUpperCase()
      return `${cardRanks[+rank - 1]}${suitValue}`
    })
  }