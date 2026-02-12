import { FC } from 'react';
import { useStyles } from './styles';

export interface IInputProps  {
    value?: string,
    type?: React.HTMLInputTypeAttribute,
    label?: string,
    disabled?: boolean,
    placeholder?: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
}

export const Input:FC<IInputProps> = ({ value, onChange, disabled, placeholder, label, type="text" }) => {
    const classes = useStyles()
    
    return (
        <div className={classes.root}>
        {label && <label className={classes.label}>{label}</label>}
        <input
            className={classes.input}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
        />
        </div>

    )
};

