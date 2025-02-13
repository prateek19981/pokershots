import * as React from 'react'
import Svg, {
  Path,
  G,
  Mask,
  Defs,
  RadialGradient,
  Stop,
  LinearGradient
} from 'react-native-svg'
/* SVGR has dropped some elements not supported by react-native-svg: filter */

const SecondRankIcon = (props) => (
  <Svg
    width={32}
    height={36}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Path d="M30 9l-4-4v4h4z" fill="#212427" />
    <G filter="url(#a)">
      <Path d="M26 5v14.086l-10 6.882-10-6.882V5h20z" fill="#212427" />
      <Path
        d="M7.37 20.596l-.226-.156v-.275l.001-13.444v-.523h17.711V20.44l-.226.155-8.333 5.738-.297.204-.296-.204-8.333-5.737zM16 27.333l9.477-6.522V5.523H6.523V20.81L16 27.333z"
        fill="url(#b)"
        stroke="url(#c)"
        strokeWidth={1.045}
      />
      <Mask id="a" fill="#fff">
        <Path d="M8.501 19.781l7.5 5.162 7.5-5.162v-.796l-7.5 5.162-7.5-5.162v.796z" />
      </Mask>
      <Path
        d="M8.501 19.781l7.5 5.162 7.5-5.162v-.796l-7.5 5.162-7.5-5.162v.796z"
        fill="url(#d)"
      />
      <Path
        d="M8.501 19.781l-.592.861-.453-.311v-.55H8.5zm7.5 5.162l.593.86-.593.409-.592-.408.592-.861zm7.5-5.162h1.045v.55l-.453.311-.592-.86zm0-.796l-.593-.86 1.638-1.128v1.988h-1.045zm-7.5 5.162l.593.86-.593.409-.592-.408.592-.861zm-7.5-5.162H7.456v-1.988l1.638 1.127-.593.861zm.593-.065l7.5 5.162-1.185 1.722-7.5-5.162 1.185-1.722zm6.315 5.162l7.5-5.162 1.184 1.722-7.499 5.162-1.185-1.722zm7.047-4.3v-.797h2.09v.796h-2.09zm1.637.064l-7.499 5.162-1.185-1.722 7.5-5.162 1.184 1.722zm-8.684 5.162l-7.5-5.162 1.185-1.722 7.5 5.162-1.185 1.722zm-5.863-6.023v.796h-2.09v-.796h2.09z"
        fill="url(#e)"
        mask="url(#a)"
      />
      <Path
        d="M16.446 9.78c.544 0 1.012.1 1.404.3.4.2.704.472.912.816.208.344.312.728.312 1.152 0 .456-.1.896-.3 1.32-.192.416-.516.88-.972 1.392-.456.512-1.124 1.188-2.004 2.028h3.456L19.086 18h-5.028v-1.128c1.024-1.04 1.756-1.808 2.196-2.304.448-.504.764-.932.948-1.284.192-.36.288-.732.288-1.116 0-.368-.108-.656-.324-.864-.208-.208-.488-.312-.84-.312a1.65 1.65 0 00-.828.204c-.232.128-.476.344-.732.648l-.936-.744c.68-.88 1.552-1.32 2.616-1.32z"
        fill="#fff"
      />
    </G>
    <Defs>
      <RadialGradient
        id="c"
        cx={0}
        cy={0}
        r={1}
        gradientUnits="userSpaceOnUse"
        gradientTransform="matrix(9.14403 11.4774 -47.60468 37.9266 14.49 11.198)"
      >
        <Stop stopColor="#B6B6B6" />
        <Stop offset={1} stopColor="#666" />
      </RadialGradient>
      <RadialGradient
        id="e"
        cx={0}
        cy={0}
        r={1}
        gradientUnits="userSpaceOnUse"
        gradientTransform="matrix(6.85817 3.26105 -10.76308 22.63538 14.868 20.747)"
      >
        <Stop stopColor="#B6B6B6" />
        <Stop offset={1} stopColor="#666" />
      </RadialGradient>
      <LinearGradient
        id="b"
        x1={16}
        y1={5}
        x2={16}
        y2={27.968}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#28282E" />
        <Stop offset={0.604} stopColor="#1A1A1C" />
        <Stop offset={1} stopColor="#1A1A1C" />
      </LinearGradient>
      <LinearGradient
        id="d"
        x1={16.001}
        y1={18.985}
        x2={16.001}
        y2={24.943}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#28282E" />
        <Stop offset={0.604} stopColor="#1A1A1C" />
        <Stop offset={1} stopColor="#1A1A1C" />
      </LinearGradient>
    </Defs>
  </Svg>
)

export default SecondRankIcon
