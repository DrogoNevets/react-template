import { PropsWithChildren } from 'react';
import './Button.scss';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'success'
  | 'warning'
  | 'error';

export type ButtonProps = {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  variant?: ButtonVariant;
  className?: string;
};

export const Button: React.FC<PropsWithChildren<ButtonProps>> = ({
  onClick,
  disabled = false,
  variant = 'primary',
  className = '',
  children,
}) => {
  const getButtonClass = (): string => {
    const baseClass = 'button';
    const variantClass = variant !== 'primary' ? `button--${variant}` : '';
    return [baseClass, variantClass, className].filter(Boolean).join(' ');
  };

  return (
    <button onClick={onClick} disabled={disabled} className={getButtonClass()}>
      {children}
    </button>
  );
};
