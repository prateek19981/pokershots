import { useRef } from 'react'
import { SharedValue, runOnUI, useDerivedValue, useSharedValue } from 'react-native-reanimated'

import { Layout, LayoutType } from './use-game-points-layout'
import { destroyTable, initializePoint, initializeTable } from './use-game-points-native'

export interface PointParams {
  tableId: string
  seatId: SharedValue<number> | number
  type: LayoutType
  min: number
  len: number
}

abstract class BasePoint {
  private _seatShiftTimeline: SharedValue<number>

  protected readonly _points: PlayerPoints = new PlayerPoints()
  protected readonly _params: SharedValue<PointParams>

  public get seatShiftTimeline(): SharedValue<number> {
    return this._seatShiftTimeline
  }

  public get params() {
    return this._params
  }

  protected constructor(points: PlayerPoints, params: SharedValue<PointParams>) {
    // We duplicate references to all table-shift animations,
    // since using points was causing circular reference problem
    // after upgrading to reanimated 3.0.2.
    this._seatShiftTimeline = points.seatShiftTimeline
    this._params = params
  }
}

export class AnimatedPoint extends BasePoint {
  protected readonly _seatId: number

  protected constructor(points: PlayerPoints, params: SharedValue<PointParams>, seatId: number) {
    super(points, params)
    this._seatId = seatId
  }

  public get seatId() {
    return this._seatId
  }

  public static create(points: PlayerPoints, tableId: string, layoutType: LayoutType): AnimatedPoint[] {
    const config = points.tableConfig[layoutType]
    // Starting from reanimated 3.0.2 we should explicitly pass SharedValue/DerivedValue,
    // as a separate variable. Using a parent object won't work (e.g. points.seatShiftTimeline).
    const seatShiftActual = points.seatShiftActual
    const seatShiftTarget = points.seatShiftTarget

    const layout = config.layout.map((seatValue, seatId) => {
      const params = useDerivedValue(() => initializePoint(tableId, layoutType, seatId, seatShiftActual, seatShiftTarget))
      return new AnimatedPoint(points, params, seatId)
    })
    return layout
  }
}

export class PlayerPoints {
  private _initialized = false

  private _numberOfSeats: number = 0
  private _numberOfCards: number = 0
  private _numberOfPoints: number = 0

  private _tableConfig: any = null

  private _seatShiftTimeline: SharedValue<number> = useSharedValue<number>(0)
  private _seatShiftActual: SharedValue<number> = useSharedValue<number>(0)
  private _seatShiftTarget: SharedValue<number> = useSharedValue<number>(0)
  private _seats: ReadonlyArray<AnimatedPoint> = []
  private _cards: ReadonlyArray<AnimatedPoint> = []

  public get numberOfSeats(): number {
    return this._numberOfSeats
  }
  public get numberOfCards(): number {
    return this._numberOfCards
  }
  public get numberOfPoints(): number {
    return this._numberOfPoints
  }

  public get tableConfig(): any {
    return this._tableConfig
  }

  public get seatShiftTimeline(): SharedValue<number> {
    return this._seatShiftTimeline
  }
  public get seatShiftActual(): SharedValue<number> {
    return this._seatShiftActual
  }
  public get seatShiftTarget(): SharedValue<number> {
    return this._seatShiftTarget
  }

  public get seats(): ReadonlyArray<AnimatedPoint> {
    return this._seats
  }
  public get cards(): ReadonlyArray<AnimatedPoint> {
    return this._cards
  }

  public initialize(tableId: string, numberOfSeats: number, numberOfCards: number, numberOfPoints: number) {
    this._numberOfSeats = this._numberOfSeats || numberOfSeats
    this._numberOfCards = this._numberOfCards || numberOfCards
    this._numberOfPoints = this._numberOfPoints || numberOfPoints

    this._tableConfig = this._tableConfig || Layout.getTableConfig(numberOfSeats, numberOfCards, numberOfPoints)

    this._seatShiftTimeline = useSharedValue<number>(0)
    this._seatShiftActual = useSharedValue<number>(0)
    this._seatShiftTarget = useSharedValue<number>(0)

    if (!this._initialized) {
      this._initialized = true

      initializeTable(tableId, this._tableConfig)
      runOnUI(initializeTable)(tableId, this._tableConfig)
    }

    this._seats = AnimatedPoint.create(this, tableId, LayoutType.Seat)
  }

  public destroy(tableId: string) {
    destroyTable(tableId)
    runOnUI(destroyTable)(tableId)
  }
}

export const useGamePoints = (tableId: string, numberOfSeats: number, numberOfCards: number, numberOfPoints: number): PlayerPoints => {
  const points = useRef(new PlayerPoints())
  points.current.initialize(tableId, numberOfSeats, numberOfCards, numberOfPoints)
  return points.current
}
