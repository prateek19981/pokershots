type ObjectType = {
  [key: string]: boolean | string | number | ObjectType | any
}

type ObjectTypeNumber = {
  [key: string]: number
}

type FunctionType = (...args) => void

type FunctionTypeNumber = (...args) => number

type FunctionTypeString = (...args) => string

type FunctionTypeObject = (...args) => ObjectType

type CustomImageSourceType = {
  uri: string
  isLocal?: boolean
}

type ArrayType = Array<boolean | string | number | ObjectType>
