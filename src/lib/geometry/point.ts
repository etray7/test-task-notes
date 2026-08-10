import type { WeakBrand } from '../types';

export interface Point {
  readonly x: number;
  readonly y: number;
}

export type ClientPoint = WeakBrand<Point, 'ClientPoint'>;
export type BoardPoint = WeakBrand<Point, 'BoardPoint'>;
export type Vector = WeakBrand<Point, 'Vector'>;

export const ORIGIN: Point = { x: 0, y: 0 };

export const toBoardPoint = (client: ClientPoint, boardOrigin: Point): BoardPoint => ({
  x: client.x - boardOrigin.x,
  y: client.y - boardOrigin.y,
});

export const vectorBetween = (from: BoardPoint, to: BoardPoint): Vector => ({
  x: to.x - from.x,
  y: to.y - from.y,
});

export const vectorLength = (vector: Vector): number =>
  Math.sqrt(vector.x * vector.x + vector.y * vector.y);

export const squareLock = (vector: Vector): Vector => {
  const magnitude = Math.max(Math.abs(vector.x), Math.abs(vector.y));
  return {
    x: Math.sign(vector.x) * magnitude,
    y: Math.sign(vector.y) * magnitude,
  };
};
