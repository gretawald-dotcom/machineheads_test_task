import { FC, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, IRootState, fetchPostsRequest, IFetchPostsStateType  } from "../../api";
import { useStyles } from "./styles";
import { Post } from "../../ui";
import { Link, useParams } from "react-router-dom";

export const PostsPage: FC = () => {    
    const classes = useStyles();
    const dispatch = useDispatch<AppDispatch>();
    const { id = 1 } = useParams(); 
    
    const [currentPage, ] = useState(Number(id));
    const {posts = [], pageCount, loading } = useSelector<IRootState, IFetchPostsStateType>(state => state.posts);

    useEffect(() => {
        dispatch(fetchPostsRequest(currentPage))
    }, [currentPage])

    return(
        <div>
            <div className={classes.actions}>
                {(currentPage !== 1 && !loading) && <Link to={`/posts/${currentPage - 1}`}>Назад</Link>}
                <div>
                    {id}
                </div>
                {(currentPage !== pageCount && !loading) && <Link to={`/posts/${currentPage + 1}`} >Вперёд</Link>}
            </div>
            {loading && <div>Загрузка...</div>}
            <div className={classes.posts}>
                {posts.map((post) =><Post key={post.id} {...post}/> )}
            </div>
           
        </div>
    )
} 