import sendingAcLogo from '@/assets/icons/sending-ac-logo.svg?url';

const MainLogo = ({ className }: { readonly className?: string }) => (
  <img src={sendingAcLogo} alt="sending.ac company logo" style={{ width: '160px', height: 'auto' }} className={className} />
);

export default MainLogo;
