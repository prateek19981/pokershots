import { Device } from '../../../utils/device'

export enum LayoutType {
  Seat = 'seat'
}

export class Layout {
  protected static readonly TABLE_PERIMETER = {
    seat: {
      'P': [145, 140, 150, 110, 210],
      '2': [0, 500],
      '3': [0, 346, 654],
      '4': [0, 350, 500, 650],
      '5': [0, 200, 350, 650, 800],
      '6': [0, 180, 330, 500, 670, 820],
      '7': [0, 140, 230, 386, 614, 770, 860],
      '8': [0, 140, 230, 346, 500, 654, 770, 860]
    }
  }

  protected static getSegmentLength(x1: number, y1: number, x2: number, y2: number) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2))
  }

  protected static getEllipseDimensions(a: number, b: number, centerX = 0, centerY = 0, anglePrecision = 0.5) {
    let x0 = 0
    let y0 = b

    const points = [
      {
        stepLength: 0,
        coordinatePoint: { x: centerX + x0, y: centerY + y0 }
      }
    ]
    let totalLength = 0
    for (let angle = 90 - anglePrecision; angle >= 0; angle -= anglePrecision) {
      const x = a * Math.cos((angle * Math.PI) / 180)
      const y = b * Math.sin((angle * Math.PI) / 180)
      const stepLength = Layout.getSegmentLength(x0, y0, x, y)
      totalLength += stepLength
      x0 = x
      y0 = y
      points.push({
        stepLength,
        coordinatePoint: { x: centerX + x0, y: centerY + y0 }
      })
    }
    return {
      totalLength: Math.round(totalLength),
      points
    }
  }

  protected static getEllipsePoints(
    ellipseInfo: any,
    step: number,
    centerX = 0,
    centerY = 0,
    mirrorX: boolean,
    mirrorY: boolean,
    offset = 0
  ) {
    const points = []
    let length = 0
    let i = 0
    let currentStep = 0
    while (length <= ellipseInfo.totalLength - offset && i < ellipseInfo.points.length) {
      const currentPoint = ellipseInfo.points[i]
      currentStep += currentPoint.stepLength
      if (currentStep >= step) {
        const x = (centerX + currentPoint.coordinatePoint.x) * (mirrorX ? -1 : 1)
        const y = (centerY + currentPoint.coordinatePoint.y) * (mirrorY ? -1 : 1)
        points.push({ x, y })
        currentStep -= step
      }
      length += currentPoint.stepLength
      i++
    }
    return points
  }

  protected static getLinePoints(
    xs: number,
    ys: number,
    xl: number,
    yl: number,
    step: number,
    distance: number,
    offset = 0,
    isReverse: boolean
  ) {
    const points = []

    if (xl === xs) {
      while (Math.round(offset) < distance) {
        const x = xs
        const y = ys + (isReverse ? -offset : offset)
        points.push({ x, y })
        offset += step
      }
    } else {
      while (Math.round(offset) < distance) {
        const t = offset / distance
        const tx = (1 - t) * xs + t * xl
        const ty = (1 - t) * ys + t * yl
        points.push({ x: tx, y: ty })
        offset += step
      }
    }
    return points
  }

  public static getPerimeterPoints(type: LayoutType, numberOfPoints: number, factor: number, isDesktop: boolean) {
    const a1 = Layout.TABLE_PERIMETER[type].P[0] * factor * 0.4
    const b1 = Layout.TABLE_PERIMETER[type].P[1] * factor * 0.4
    const a2 = Layout.TABLE_PERIMETER[type].P[2] * factor * 0.4
    const b2 = Layout.TABLE_PERIMETER[type].P[3] * factor * 0.4
    const distance = Layout.TABLE_PERIMETER[type].P[4] * factor

    // Swap X and Y for desktop layout (rotate 90 degrees)
    // if (isDesktop) {
    //   ;[a1, b1] = [b1, a1] // Swap X and Y
    //   ;[a2, b2] = [b2, a2]
    // }

    const verticalOffset = distance / 2 - 40
    const topEllipse = Layout.getEllipseDimensions(a1, b1, 0, verticalOffset - b1)
    const bottomEllipse = Layout.getEllipseDimensions(a2, b2, 0, verticalOffset - b2)
    const lineLength = Math.round(Layout.getSegmentLength(a1, 0, a2, distance))
    const perimeter = topEllipse.totalLength * 2 + bottomEllipse.totalLength * 2 + lineLength * 2
    const step = perimeter / numberOfPoints

    let offset = 0
    const topRightCorner = Layout.getEllipsePoints(topEllipse, step, 0, b1, false, true)

    offset = (step - ((topEllipse.totalLength - offset) % step)) % step
    const rightSide = Layout.getLinePoints(a1, -verticalOffset, a2, verticalOffset, step, distance, offset, false)

    offset = (step - ((lineLength - offset) % step)) % step
    const bottomRightCorner = Layout.getEllipsePoints(bottomEllipse, step, 0, b2, false, false, offset).reverse()

    offset = 0
    const bottomLeftCorner = Layout.getEllipsePoints(bottomEllipse, step, 0, b2, true, false, offset)

    offset = (step - ((bottomEllipse.totalLength - offset) % step)) % step
    const leftSide = Layout.getLinePoints(-a2, verticalOffset, -a1, -verticalOffset, step, distance, offset, true)

    offset = (step - ((lineLength - offset) % step)) % step
    const topLeftCorner = Layout.getEllipsePoints(topEllipse, step, 0, b1, true, true, offset).reverse()

    let points = [
      { x: 0, y: b2 + verticalOffset },
      ...bottomLeftCorner,
      ...leftSide,
      ...topLeftCorner,
      { x: 0, y: -(b1 + verticalOffset) },
      ...topRightCorner,
      ...rightSide,
      ...bottomRightCorner
    ]

    // If desktop, swap all x and y coordinates to keep layout horizontal
    if (isDesktop) {
      points = points.map(({ x, y }) => ({ x: -y, y: x }))
    }

    return points
  }

  public static getPerimeterLayout(type: LayoutType, numberOfPoints: number, numberOfSeats: number) {
    // Retrieve perimeter layout for specific numberOfSeats
    const layout = Layout.TABLE_PERIMETER[type][`${numberOfSeats}`]

    // Convert range from [0...1000] to [0...numberOfPoints]
    return layout.map((v) => Math.round((v * numberOfPoints) / 1000))
  }

  public static getTableConfig(numberOfSeats: number, numberOfCards: number, numberOfPoints: number) {
    // Available perimeter types
    const perimeterTypes = [LayoutType.Seat]

    return perimeterTypes.reduce(
      (result, perimeterType) => {
        const points = Layout.getPerimeterPoints(perimeterType, numberOfPoints, Device.tableScale, true)
        const layout = Layout.getPerimeterLayout(perimeterType, numberOfPoints, numberOfSeats)

        const pointIndices = [...points.keys()]
        const pointPositionX = [...points.map((p) => p.x)]
        const pointPositionY = [...points.map((p) => p.y)]

        return {
          ...result,
          [perimeterType]: {
            points,
            layout,
            pointIndices,
            pointPositionX,
            pointPositionY
          }
        }
      },
      {
        numberOfSeats,
        numberOfCards,
        numberOfPoints
      }
    )
  }
}
