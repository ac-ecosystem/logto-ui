import useSocialSignInListener from './use-social-sign-in-listener';
import SendingACLoadingScreen from '@/shared/components/SendingACLoadingScreen';

/**
 * Social sign-in callback page
 */
type Props = {
  readonly connectorId: string;
};

const SocialSignIn = ({ connectorId }: Props) => {
  const { loading } = useSocialSignInListener(connectorId);

  return loading ? <SendingACLoadingScreen message="Signing you in..." /> : null;
};

export default SocialSignIn;
