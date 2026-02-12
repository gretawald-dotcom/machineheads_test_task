import { createUseStyles } from "react-jss";

export const useStyles = createUseStyles({
    root:{
        display: "flex", 
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        
    },

    login: {
        position: "relative",
        marginTop: 8
    },

    error: {
        fontSize: 10,
        color: "red",
    }
})