import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/styles';
import { Page, Alert } from 'components';
import { Header } from './components';
import { getGeneralSettings, isThereAnyHPProcess, startHPProcess, getHPTimelineEvents, resetHPTimelineEvents, getEntitiesByUser } from "../../actions";
import { connect } from "react-redux";
import { Typography, Button, CircularProgress } from "@material-ui/core";
import { Link as RouterLink } from 'react-router-dom';

const useStyles = makeStyles(theme => ({
    root: {},
    loading: {
        width: theme.breakpoints.values.md,
        maxWidth: '100%',
        margin: '0 auto',
        padding: '80px 24px',
        [theme.breakpoints.up('md')]: {
            padding: '7 0px 24px'
        }
    },
    alert: {
        width: theme.breakpoints.values.md,
        maxWidth: '100%',
        margin: '30px auto -20px auto',
        padding: '10px 24px',
        [theme.breakpoints.up('md')]: {
            padding: '7 0px 24px'
        }
    },
    buttonContainer: {
        textAlign: 'center',
        marginTop: 25
    }
}));

const initialAlertState = { show: false, content: "", variant: "", code: "" };

const HPImport = (props) => {
    const classes = useStyles();
    const [alert, setAlert] = useState(initialAlertState);
    const [startLoading, setStartLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    const [showHeader, setShowHeader] = useState(true);
    var setIntervl = null;

    const checkStatusAndGetEvents = async () => {
        return new Promise((resolve, reject) => {
            props.isThereAnyHPProcess().then(async result => {
                resolve();
            }).catch(err => {
                setAlert({ show: true, variant: "error", content: "Error occurred while checking status of the process!" });
                setLoading(false);
                reject();
            });
        })
    };

    const getEntities = async () => {
        return new Promise((resolve, reject) => {
            props.getEntitiesByUser().then(async result => {
                setLoading(false);
                resolve();
            }).catch(err => {
                setLoading(false);
                setAlert({ show: true, variant: "error", content: "Error occurred while getting the entities!" });
                reject();
            });
        });
    };

    useEffect(() => {
        setLoading(true);
        (async () => {
            await checkStatusAndGetEvents();
            await getEntities();
        })();
        setIntervl = setInterval(async () => {
            await checkStatusAndGetEvents();
        }, 5000);
        props.getGeneralSettings();

        // Clean up
        return () => {
            if (setIntervl) {
                clearInterval(setIntervl);
            }
        }
    }, []);

    const handleStartProcess = async (values) => {
        if (!values.month.trim() || !values.year.trim() || values.entities.length === 0) {
            setAlert({ show: true, variant: "error", content: "Please select a period and entity to start the import process!" });
            return;
        }

        setAlert({ ...alert, show: false });

        try {
            setStartLoading(true);
            await props.startHPProcess(values).then(res => {
                if (res.code === "ADD_QUEUE") {
                    setAlert({ show: true, variant: "success", code: "ADD_QUEUE", content: "Execution is added to the queue. It will be executed when its turn comes." });
                    setShowHeader(false);
                } else {
                    setAlert({ show: true, variant: "success", code: "START_PROCESS", content: "Execution process successfully started. You can follow up the execution in the Overview page." });
                    setShowHeader(false);
                }
            }).catch(error => {
                setAlert({ show: true, variant: "error", content: "Error occurred. Process could not be started! Please try again later." });
            });
        } catch (err) {
            setAlert({ show: true, variant: "error", content: "Error occurred. Process could not be started! Please try again later." });
        }
    };

    const renderPageContent = () => {
        if (showHeader && props.settings) {
            let processExists = Object.keys(props.processInProgress).length > 0 ? true : false;
            return (<Header processExists={processExists} onSubmit={handleStartProcess} startLoading={startLoading} entities={props.entities} settings={props.settings} />);
        }
    };

    return (
        <Page
            className={classes.root}
            title="Hyperion Import Data"
        >
            {alert.show ?
                <div className={classes.alert}>
                    <Alert message={alert.content} variant={alert.variant} onClose={() => setAlert({ ...alert, show: false })} />
                    {
                        alert.code === "START_PROCESS" || alert.code === "ADD_QUEUE" ? <div className={classes.buttonContainer}>
                            <Button
                                color="primary"
                                component={RouterLink}
                                to="/overview"
                                variant="outlined"
                            >
                                Go to Overview
                            </Button>
                        </div> : ""
                    }
                </div> : ""}

            {
                loading ?
                    <div className={classes.loading}>
                        <Typography
                            align="center"
                            component="h2"
                            variant="subtitle1"
                        >
                            <CircularProgress size={60} />
                        </Typography>
                    </div> : renderPageContent()
            }
        </Page>
    );
};

const mapStateToProps = (state) => ({
    isThereAnyProcessLoading: state.hp.isThereAnyProcessLoading,
    processInProgress: state.hp.processInProgress,
    timelineEvents: state.hp.timelineEvents,
    entities: state.hp.entities,
    settings: state.settings.general
});

const mapDispatchToProps = {
    isThereAnyHPProcess,
    startHPProcess,
    getHPTimelineEvents,
    getEntitiesByUser,
    resetHPTimelineEvents,
    getGeneralSettings
};

export default connect(mapStateToProps, mapDispatchToProps)(HPImport);
