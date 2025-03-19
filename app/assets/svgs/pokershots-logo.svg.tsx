import * as React from "react"
const PokerShots = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={40}
    height={40}
    fill="none"
    {...props}
  >
    <rect width={40} height={40} fill="#041B67" rx={8} />
    <path
      fill="#fff"
      d="M11.961 20.924h4.065L11.624 30l11.684-12.88h-8.016l1.304-3.316h7.8c.91 0 1.698.761 1.508 1.658-.19.897-.585 1.141-.965 1.658-.38.516-3.438 3.804-3.438 3.804s7.337-.57 7.976-5.462C30.116 10.571 25.55 10 24.123 10h-9.06c-.617 0-1.17.378-1.394.953l-3.104 7.924a1.5 1.5 0 0 0 1.396 2.047Z"
    />
  </svg>
)
export default PokerShots
