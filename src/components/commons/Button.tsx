import React from 'react';
import { useRouter } from 'next/router';
import { useExternalLinkModal } from 'src/hooks/useExternalLinkModal';

interface ButtonProps {
  label: string;
  goToUrl?:
    | string
    | {
        href: string;
      };
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  callBack?: () => void;
  id?: string;
  textColor?: string;
}

const Button: React.FC<ButtonProps> = ({
  label,
  goToUrl,
  onClick,
  disabled = false,
  className = '',
  callBack,
  id,
  textColor,
}) => {
  const router = useRouter();
  const { showModal } = useExternalLinkModal();

  // Helper function to check if URL is external
  const isExternalUrl = (url: string): boolean => {
    return url.startsWith('http://') || url.startsWith('https://');
  };

  const handleClick = () => {
    let url: string | undefined;
    if (goToUrl) {
      if (typeof goToUrl === 'object' && 'href' in goToUrl) {
        url = goToUrl.href;
      } else if (typeof goToUrl === 'string') {
        url = goToUrl;
      }
    }

    if (url) {
      if (isExternalUrl(url)) {
        // Show modal for external URLs using Redux
        showModal(url);
      } else {
        // Handle internal URLs with router
        router.push(url.startsWith('/') ? url : `/${url}`);
      }
    } else if (onClick) {
      onClick();
    }

    if (callBack) {
      callBack();
    }
  };

  return (
    <button
      id={id}
      onClick={handleClick}
      disabled={disabled}
      className={`${className} ${disabled ? 'btn-disabled' : ''} ${
        textColor ? `text-${textColor}` : 'text-white'
      }`}
    >
      {label}
    </button>
  );
};

export default Button;
