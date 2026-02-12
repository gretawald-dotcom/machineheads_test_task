import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles({
    // По-хорошему цвета и типографику вынести отдельно
    root: {
        display: "flex",
        flexDirection: "column", 
        gap: 4,
    },

    input: {
        display: 'block',
        width: '100%',
        height: 28,
        borderRadius: 4,
        boxShadow: 'none',
        border: [1, 'solid', '#ced6e0'],
        transition: ['all', '0.3s', 'ease-in-out'],
        fontSize: 16,
        padding: [4, 14],
        background: '#fff',
        color: '#1a3b5d',
    },

    label: {
       color: '#1a3b5d',
    }
});

