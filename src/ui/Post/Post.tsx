import { FC } from "react";
import { IPostType } from "../../api/fetchPosts";
import { useStyles } from "./styles";

export const Post: FC<IPostType> = ({title, tagsNames, authorName, updatedAt, createdAt, previewPicture }) =>  {
    const classes = useStyles()

    return (
        <div className={classes.root}>
            <h2>{title}</h2>
            <div className={classes.tags}>
                {tagsNames?.map((tag) => <div className={classes.tag}>{tag}</div>)}
            </div>
            <div className={classes.subheader}>
                <div>{authorName}</div>
                <div className={classes.date}>
                    <div>Опубликовано: {createdAt}</div>
                    <div>Изменено: {updatedAt}</div>
                </div>
            </div>
            <div className={classes.container}>
                <img className={classes.image} title={previewPicture.name} src={previewPicture.url}/>
            </div>
            
        </div>
    )
}