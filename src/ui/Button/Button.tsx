import { FC } from 'react';
import { useStyles } from './styles';
import clsx from 'clsx';

interface IButtonProps {
    type?: 'primary' | 'outline';
    disabled?: boolean;
    children: React.ReactNode;
    onClick: (e: React.SyntheticEvent<HTMLButtonElement>) => void;
    
};

export const Button: FC<IButtonProps> = ({ children, onClick, type = 'primary', disabled }) => {
    const classes = useStyles();
    
    return (
        <button 
          disabled={disabled} 
          className={clsx(classes.root, classes[type])} 
          onClick={onClick}
        >
            {children}
        </button>
    );    
}
