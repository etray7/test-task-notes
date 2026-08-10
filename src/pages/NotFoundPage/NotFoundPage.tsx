import { CenteredLayout } from '@templates/CenteredLayout';
import { Stack } from '@ui-kit/atoms/Stack';
import { Text } from '@ui-kit/atoms/Text';
import { Link } from 'react-router';
import styles from './NotFoundPage.module.css';

export const NotFoundPage = () => (
  <CenteredLayout>
    <Stack gap="3" align="center">
      <Text as="h1" size="2xl" weight="bold" tone="strong">
        Nothing pinned here
      </Text>
      <Text tone="muted">That page does not exist.</Text>
      <Link className={styles.link} to="/">
        Go to the board
      </Link>
    </Stack>
  </CenteredLayout>
);
