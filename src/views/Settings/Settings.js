import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/styles';
import { Page } from 'components';
import {
    Header,
    SQLSettings,
    GeneralSettings,
    UserSettings
} from './components';
import { Redirect } from 'react-router-dom';
import { addUser, addEntity, editEntity, deleteEntity, editUser, getSQLSettings, getGeneralSettings, getUsers, getAllEntities, saveGeneralSettings, saveSQLSettings, deleteUser, resetSettings } from "../../actions";
import { connect } from "react-redux";
import { Tabs, Tab, Divider, colors, Typography, CircularProgress } from "@material-ui/core";
import CustomSnackbar from '../../components/CustomSnackbar';
import PropTypes from 'prop-types';
import * as jwtDecode from 'jwt-decode';
import useRouter from 'utils/useRouter';

const useStyles = makeStyles(theme => ({
    root: {
        width: theme.breakpoints.values.lg,
        maxWidth: '100%',
        margin: '0 auto',
        padding: theme.spacing(3)
    },
    loading: {
        width: theme.breakpoints.values.md,
        maxWidth: '100%',
        margin: '0 auto',
        padding: '80px 24px',
        [theme.breakpoints.up('md')]: {
            padding: '7 0px 24px'
        }
    },
    tabs: {
        marginTop: theme.spacing(3)
    },
    divider: {
        backgroundColor: colors.grey[300]
    },
    content: {
        marginTop: theme.spacing(3)
    }
}));

const Settings = (props) => {
    const { match, history } = props;
    const classes = useStyles();
    const { tab } = match.params;
    const [saveLoading, setSaveLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [tabs, setTabs] = useState([{ value: 'general', label: 'General Settings' }]);
    const [snackbar, setSnackbar] = useState({
        open: false,
        type: '',
        content: ''
    });
    const router = useRouter();

    useEffect(() => {
        let token = jwtDecode(localStorage.getItem('token'));
        if (token.authority !== 0 && token.authority !== -1) {
            router.history.push('/errors/error-401');
        }

        if (token.authority === -1) {
            setTabs([
                { value: 'general', label: 'General Settings' },
                { value: 'sql', label: 'SQL Settings' },
                { value: 'users', label: 'User Settings' }
            ]);
        } else {
            setTabs([
                { value: 'general', label: 'General Settings' },
                { value: 'users', label: 'User Settings' }
            ]);
        }
        setLoading(false);

        return () => {
            props.resetSettings();
        }
    }, []);

    const getUserSettings = () => {
        props.getUsers();
        props.getAllEntities();
    };

    const getSQLSettings = () => {
        props.getSQLSettings();
    };

    const handleTabsChange = (event, value) => {
        history.push(value);
    };

    if (loading) {
        return (<div className={classes.loading}>
            <Typography
                align="center"
                component="h2"
                variant="subtitle1"
            >
                <CircularProgress size={60} />
            </Typography>
        </div>);
    }

    if (!tab) {
        return <Redirect to="/settings/general" />;
    }

    if (!tabs.find(t => t.value === tab)) {
        return <Redirect to="/errors/error-404" />;
    }

    const onSubmitSQLSettings = async (value) => {
        if (!value.trim()) {
            setSnackbar({
                ...snackbar,
                open: true,
                type: 'error',
                content: 'SQL Settings are required!'
            });
            return;
        }
        setSaveLoading(true);

        try {
            await props.saveSQLSettings(value);
            setSnackbar({
                ...snackbar,
                open: true,
                type: 'success',
                content: 'SQL Settings successfully saved!'
            });
        } catch (error) {
            setSnackbar({
                ...snackbar,
                open: true,
                type: 'error',
                content: 'Error occurred while saving SQL Settings, please check settings.'
            });
        } finally {
            setSaveLoading(false);
        }
    };

    const onSubmitAddUser = async (value) => {
        return new Promise(async (resolve, reject) => {
            try {
                await props.addUser(value).then(() => {
                    setSnackbar({
                        ...snackbar,
                        open: true,
                        type: 'success',
                        content: 'User is successfully added!'
                    });
                    resolve();
                }).catch(error => {
                    reject(error);
                });
            } catch (error) {
                setSnackbar({
                    ...snackbar,
                    open: true,
                    type: 'error',
                    content: 'Error occurred while adding user, please try again later.'
                });
                reject(error);
            }
        })
    };

    const onSubmitEditUser = async (value) => {
        return new Promise(async (resolve, reject) => {
            try {
                await props.editUser(value).then(() => {
                    setSnackbar({
                        ...snackbar,
                        open: true,
                        type: 'success',
                        content: 'User is successfully edited!'
                    });
                    resolve();
                }).catch(error => {
                    reject(error);
                });
            } catch (error) {
                setSnackbar({
                    ...snackbar,
                    open: true,
                    type: 'error',
                    content: 'Error occurred while editing user, please try again later.'
                });
                reject(error);
            }
        })
    };

    const onSubmitDeleteUser = async (userId) => {
        return new Promise(async (resolve, reject) => {
            try {
                await props.deleteUser(userId).then(() => {
                    setSnackbar({
                        ...snackbar,
                        open: true,
                        type: 'success',
                        content: 'User is successfully deleted!'
                    });
                    resolve();
                }).catch(error => {
                    reject(error);
                });
            } catch (error) {
                setSnackbar({
                    ...snackbar,
                    open: true,
                    type: 'error',
                    content: 'Error occurred while deleting user, please try again later.'
                });
                reject(error);
            }
        })
    };



    const renderPageContent = () => {
        return (<>
            <Header />
            <Tabs
                className={classes.tabs}
                onChange={handleTabsChange}
                scrollButtons="auto"
                value={tab}
                variant="scrollable"
            >
                {tabs.map(tab => (
                    <Tab
                        key={tab.value}
                        label={tab.label}
                        value={tab.value}
                    />
                ))}
            </Tabs>
            <Divider className={classes.divider} />
            <div className={classes.content}>
                {tab === 'sql' && <SQLSettings
                    loading={props.loading}
                    setting={props.sqlSettings}
                    onSubmit={onSubmitSQLSettings}
                    saveLoading={saveLoading}
                    getSQLSettings={getSQLSettings}
                />}
                {tab === 'general' && <GeneralSettings />}
                {tab === 'users' && <UserSettings
                    loading={props.usersLoading}
                    getUserSettings={getUserSettings}
                    onSubmitAddUser={onSubmitAddUser}
                    onSubmitDeleteUser={onSubmitDeleteUser}
                    onSubmitEditUser={onSubmitEditUser}
                    users={props.users}
                    entities={props.entities}
                />}
            </div>
        </>)
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    return (
        <Page
            className={classes.root}
            title="Settings"
        >
            <CustomSnackbar
                onClose={handleSnackbarClose}
                open={snackbar.open}
                type={snackbar.type}
                content={snackbar.content}
            />
            {renderPageContent()}
        </Page>
    );
};


Settings.propTypes = {
    history: PropTypes.object.isRequired,
    match: PropTypes.object.isRequired
};

const mapStateToProps = (state) => ({
    loading: state.settings.loading,
    sqlSettings: state.settings.SQL,
    generalSettings: state.settings.general,
    users: state.users.users,
    usersLoading: state.users.loading,
    entities: state.hp.entities
});

const mapDispatchToProps = {
    addUser,
    addEntity,
    editEntity,
    deleteEntity,
    editUser,
    getSQLSettings,
    getGeneralSettings,
    getUsers,
    getAllEntities,
    saveGeneralSettings,
    saveSQLSettings,
    deleteUser,
    resetSettings
};

export default connect(mapStateToProps, mapDispatchToProps)(Settings);
