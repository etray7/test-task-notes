import { lazy } from 'react';
import type { RouteObject } from 'react-router';
import { RouteBoundary } from './RouteBoundary';

const BoardPage = lazy(async () => ({ default: (await import('@pages/BoardPage')).BoardPage }));
const NotFoundPage = lazy(async () => ({
  default: (await import('@pages/NotFoundPage')).NotFoundPage,
}));

export const routes: readonly RouteObject[] = [
  { path: '/', element: <RouteBoundary><BoardPage /></RouteBoundary> },
  { path: '*', element: <RouteBoundary><NotFoundPage /></RouteBoundary> },
];
