import { memo } from 'react';
import { Spinner } from '../../atoms/Spinner';
import styles from './PageSkeleton.module.css';

export interface PageSkeletonProps {
  readonly label?: string;
}

const PageSkeletonBase = ({ label = 'Loading page' }: PageSkeletonProps) => (
  <div className={styles.skeleton}>
    <Spinner label={label} />
  </div>
);

export const PageSkeleton = memo(PageSkeletonBase);
