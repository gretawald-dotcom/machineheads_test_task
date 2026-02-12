import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles({
    root: {},

    actions: {
        display: "flex",
        gap: 8,
    },

    posts: {
        display: "flex",
        flexDirection: "column",
        gap: 8,
    }
});