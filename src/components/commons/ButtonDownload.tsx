import React from 'react';

interface ButtonProps {
  label: string;
  goToUrl?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  label,
  goToUrl,
  onClick,
  disabled = false,
  className = '',
}) => {
  //const router = useRouter();

  const handleClick = () => {
    if (goToUrl) {
      // If you want to force download, create a temporary <a> element
      const link = document.createElement('a');
      link.href = goToUrl;
      // If goToUrl is a file (e.g., ends with .pdf, .docx, etc.), set download attribute
      if (/\.(pdf|docx?|xlsx?|zip|png|jpe?g|gif|csv|txt)$/i.test(goToUrl)) {
        link.setAttribute('download', '');
      } else {
        // Otherwise, open in new tab
        link.setAttribute('target', '_blank');
      }
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`${className} ${disabled ? 'btn-disabled' : ''} text-white`}
    >
      {label}
    </button>
  );
};

export default Button;
