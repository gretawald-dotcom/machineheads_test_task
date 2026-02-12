import { FC, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTokenRequest, AppDispatch, IRootState  } from "../../api";
import { Button, Input } from "../../ui";
import { useStyles } from "./styles";

export const AuthorizationPage: FC = () => {
    const classes = useStyles()
    const dispatch = useDispatch<AppDispatch>(); 
    const fetchTokenError = useSelector<IRootState, string>(state => state.token.error);

    const [email, setEmail] = useState<string | undefined>();
    const [password, setPassword] = useState<string | undefined>();
    const [hasError, setHasErrors] = useState(false)


    const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e?.target?.value);
    const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => setEmail(e?.target?.value);

    const handleLogin = () => {
        if (email && password) {
            setHasErrors(false);
            const formData = new FormData();
            formData.append('email', email);
            formData.append('password', password);
            dispatch(fetchTokenRequest(formData));
        } else {
            setHasErrors(true);
        };
    };

    return (
        <div className={classes.root}>
            <Input value={email} label="Email" placeholder="Введите email" onChange={handleChangeEmail}/>
            <Input value={password} label="Пароль" placeholder="Введитите пароль" onChange={handleChangePassword}/>
            {(hasError || fetchTokenError) && <div className={classes.error}>{fetchTokenError ?? "Пожалуйста, введите email и пароль"}</div>}
            <div className={classes.login}>
                <Button onClick={handleLogin}>Login</Button>
            </div>
            
        </div>
     
    )
}