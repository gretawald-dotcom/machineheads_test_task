import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles({
    // По-хорошему цвета и типографику вынести отдельно
    root: {
        borderRadius: 8,
        border: [1, 'solid', 'transparent'],
        padding: [4, 16],
        fontSize: 16,
        fontWeight: 500,
        fontFamily: 'inherit',
        backgroundColor: '#1a1a1a',
        cursor: 'pointer',
        transition: ['backgroundColor',  '0.25s'],

        '&:focus': {
            outline: 4
        }
    },

    outline:  {
        padding: 0,
        border: 'none',
        background: 'transparent',
        color: '#646cff',
        outline: 'none',

        '&:hover': {
            color: '#0058de',
        },

        '&:disabled': {
            color: '#878787',
            cursor: 'auto',
        }
    },

    primary: {
        backgroundColor: '#0058de',
        color: '#fff',

        '&:hover': {
             backgroundColor: '#646cff',
        },


        '&:disabled': {
            background: '#e5e5e5',
            border: '#e5e5e5',
            color: '#878787',
            cursor: 'auto',
        }

    }
});