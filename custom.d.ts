import { SharedValue } from 'react-native-reanimated'

declare module '*.svg' {
  const content: any
  export default content
}

declare module "*.svg" {
  const content: React.FunctionComponent<React.SVGAttributes<SVGElement>>
  export default content
}

type ObjectType = {
  [key: string]: boolean | string | number | ObjectType | any;
};

type ObjectTypeNumber = {
  [key: string]: number;
};

type FunctionType = (...args) => void;

type FunctionTypeNumber = (...args) => number;

type FunctionTypeString = (...args) => string;

type FunctionTypeObject = (...args) => ObjectType;

type CustomImageSourceType = {
  uri: string;
  isLocal?: boolean;
};
