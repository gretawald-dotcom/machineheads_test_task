import { createUseStyles } from "react-jss"

export const useStyles = createUseStyles({
    root: {
        padding: [4, 8],
        borderRadius: 4,
        border: [1, "solid", "#646cff"]
    },

    tags: {
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
    },

    tag: {
        fontWeight: 600,
        color: "white",
        borderRadius: 4,
        backgroundColor: "#646cff"
    },

    subheader: {
        display: "flex",
        justifyContent: 'space-between',
        alignItems: "baseline",
    },

    date: {
        fontSize: 12,
        color: "#878787",
    },

    container: {
        width: 220,
        height: 200
    },

    image: {
        width: "100%",
        height: "100%",

    }
})