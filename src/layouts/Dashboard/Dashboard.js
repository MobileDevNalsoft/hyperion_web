import React, {Suspense, useState, useEffect} from 'react';
import {renderRoutes} from 'react-router-config';
import PropTypes from 'prop-types';
import {makeStyles} from '@material-ui/styles';
import {LinearProgress} from '@material-ui/core';
import {authorize} from '../../actions';
import {NavBar, TopBar} from './components';
import {connect} from "react-redux";
import useRouter from 'utils/useRouter';

const useStyles = makeStyles(() => ({
    root: {
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
    },
    topBar: {
        zIndex: 2,
        position: 'relative'
    },
    container: {
        display: 'flex',
        flex: '1 1 auto',
        overflow: 'hidden'
    },
    navBar: {
        zIndex: 3,
        width: 256,
        minWidth: 256,
        flex: '0 0 auto'
    },
    content: {
        overflowY: 'auto',
        flex: '1 1 auto'
    }
}));

const Dashboard = props => {
    const {route} = props;

    const classes = useStyles();
    const [openNavBarMobile, setOpenNavBarMobile] = useState(false);
    const [userLoggedIn, setUserLoggedIn] = useState(false);
    const router = useRouter();

    const handleNavBarMobileOpen = () => {
        setOpenNavBarMobile(true);
    };

    const handleNavBarMobileClose = () => {
        setOpenNavBarMobile(false);
    };

    useEffect(() => {
        props.authorize().then(res => {
            setUserLoggedIn(true);
        }).catch(err => {
            router.history.push('/auth/login');
        });
    }, []);

    return (
        <div className={classes.root}>
            {userLoggedIn ? <><TopBar
                className={classes.topBar}
                onOpenNavBarMobile={handleNavBarMobileOpen}
            />
                <div className={classes.container}>
                    <NavBar
                        className={classes.navBar}
                        onMobileClose={handleNavBarMobileClose}
                        openMobile={openNavBarMobile}
                        loading={props.loading ? 1 : 0}
                        pages={props.pages}
                    />
                    <main className={classes.content}>
                        <Suspense fallback={<LinearProgress/>}>
                            {renderRoutes(route.routes)}
                        </Suspense>
                    </main>
                </div>
            </> : ""}

        </div>
    );
};

Dashboard.propTypes = {
    route: PropTypes.object,
    authorize: PropTypes.func,
    loading: PropTypes.bool,
    pages: PropTypes.array
};

const mapStateToProps = (state) => ({
    loading: state.auth.authorizeLoading,
    pages: state.auth.pages,
});

export default connect(mapStateToProps, {authorize})(Dashboard);
