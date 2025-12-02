import React, { useState, useEffect } from 'react';
import {connect} from 'react-redux';
import {makeStyles} from '@material-ui/styles';
import {
    Card,
    CardContent,
    Typography,
    Divider,
} from '@material-ui/core';
import LockIcon from '@material-ui/icons/Lock';
import Image from '../../assets/img/bg-login.jpg';
import {Page} from 'components';
import gradients from 'utils/gradients';
import {LoginForm} from './components';
import config from "../../config";
import {login} from '../../actions/authActions';
import useRouter from 'utils/useRouter';
import Slide from '@material-ui/core/Slide';
import Snackbar from '@material-ui/core/Snackbar';

const useStyles = makeStyles(theme => ({
    root: {
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing(6, 2),
        background: `url(${Image})`
    },
    card: {
        width: theme.breakpoints.values.sm,
        maxWidth: '100%',
        overflow: 'unset',
        display: 'flex',
        position: 'relative',
        '& > *': {
            flexGrow: 1,
            flexBasis: '50%',
            width: '50%'
        }
    },
    content: {
        padding: theme.spacing(8, 4, 3, 4)
    },
    media: {
        borderTopRightRadius: 4,
        borderBottomRightRadius: 4,
        padding: theme.spacing(3),
        color: theme.palette.white,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        [theme.breakpoints.down('md')]: {
            display: 'none'
        }
    },
    icon: {
        backgroundImage: gradients.green,
        color: theme.palette.white,
        borderRadius: theme.shape.borderRadius,
        padding: theme.spacing(1),
        position: 'absolute',
        top: -32,
        left: theme.spacing(3),
        height: 64,
        width: 64,
        fontSize: 32
    },
    loginForm: {
        marginTop: theme.spacing(3)
    },
    divider: {
        margin: theme.spacing(2, 0)
    },
    error: {
        backgroundColor: theme.palette.error.dark,
    },
}));

const Login = (props) => {
    const classes = useStyles();
    const router = useRouter();

    const [state, setState] = useState({
        open: false,
        message: 'Username or password is not correct.'
    });

    useEffect(() => {
        localStorage.clear();
    }, []);

    const handleClose = () => {
        setState({
            ...state,
            open: false,
        });
    };

    const onSubmit = (user) => {
        props.login(user).then(data => {
            localStorage.setItem('token', data.token);
            router.history.push('/');
        }).catch(err => {
            setState({...state, open: true});
            console.error(err);
        });
    };

    return (
        <Page
            className={classes.root}
            title={`${config.appName} | Login`}
        >
            <Card className={classes.card}>
                <CardContent className={classes.content}>
                    <LockIcon className={classes.icon}/>
                    <Typography
                        gutterBottom
                        variant="h3"
                    >
                        Log in
                    </Typography>
                    <Typography variant="subtitle2">
                        Please log in to see your account.
                    </Typography>
                    <LoginForm className={classes.loginForm} onLogin={onSubmit} loading={props.loading}/>
                    <Divider className={classes.divider}/>
                </CardContent>
            </Card>
            <Snackbar
                open={state.open}
                onClose={handleClose}
                TransitionComponent={Slide}
                ContentProps={{
                    'aria-describedby': 'message-id',
                }}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                message={<span id="message-id">{state.message}</span>}
                autoHideDuration={4000}
            />
        </Page>
    );
};


const mapStateToProps = (state) => ({
    loading: state.auth.loading,
    error: state.auth.error
});

const mapDispatchToProps = {
    login
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);
