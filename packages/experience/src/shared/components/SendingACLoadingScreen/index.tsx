import { type ReactNode } from 'react';

import LoadingRing from '@/assets/icons/loading-ring.svg?react';
import MainLogo from '@/shared/components/MainLogo';

import styles from './index.module.scss';

type Props = {
  readonly message?: string;
};

const SendingACLoadingScreen = ({  message = 'Signing you in...' }: Props) => {
  return (
    <div className={styles.container}>
      <div className={styles.logoContainer}>{<MainLogo />}</div>
      <div className={styles.content}>
        <LoadingRing className={styles.spinner} />
        <p className={styles.text}>{message}</p>
      </div>
    </div>
  );
};

export default SendingACLoadingScreen;
