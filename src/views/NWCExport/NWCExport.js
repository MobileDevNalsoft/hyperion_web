import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/styles';
import { Page, Alert } from 'components';
import { Header } from './components';
import { getGeneralSettings, isThereAnyNWCProcess, startNWCProcess, getNWCTimelineEvents, resetNWCTimelineEvents } from "../../actions";
import { connect } from "react-redux";
import { Button, Typography, CircularProgress } from "@material-ui/core";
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

const NWCExport = (props) => {
    const classes = useStyles();
    const [alert, setAlert] = useState(initialAlertState);
    const [showHeader, setShowHeader] = useState(true);
    const [startLoading, setStartLoading] = useState(false);
    const [loading, setLoading] = useState(true);
    var setIntervl = null;

    const checkStatusAndGetEvents = async () => {
        props.isThereAnyNWCProcess().then(async result => {
            setLoading(false);
        }).catch(err => {
            setAlert({ show: true, variant: "error", content: "Error occurred while checking status of the process!" });
        });
    };

    useEffect(() => {
        setLoading(true);
        (async () => await checkStatusAndGetEvents())();
        setIntervl = setInterval(async () => {
            await checkStatusAndGetEvents();
        }, 5000);
        props.getGeneralSettings();

        return () => {
            if (setIntervl) {
                clearInterval(setIntervl);
            }
        }
    }, []);

    const handleStartProcess = async (values) => {
        if (!values.month.trim() || !values.year.trim()) {
            setAlert({ show: true, variant: "error", content: "Please select a period and year to start the process!" });
            return;
        }

        setStartLoading(true);
        try {
            await props.startNWCProcess(values);
            setAlert({ show: true, variant: "success", code: "START_PROCESS", content: "Execution process successfully started. You can follow up the execution in the Overview page." });
            setShowHeader(false);
        } catch (err) {
            setAlert({ show: true, variant: "error", content: "Error occurred. Process could not be started! Please try again later." });
        }
    };

    const renderPageContent = () => {
        if (showHeader) {
            let processExists = Object.keys(props.processInProgress).length > 0 ? true : false;
            return (<Header process={props.processInProgress} processExists={processExists} onSubmit={handleStartProcess} startLoading={startLoading} settings={props.settings} />);
        }
    };

    return (
        <Page
            className={classes.root}
            title="NWC Export Data"
        >
            {alert.show ?
                <div className={classes.alert}>
                    <Alert message={alert.content} variant={alert.variant} onClose={() => setAlert({ ...alert, show: false })} />
                    {
                        alert.code === "START_PROCESS" ? <div className={classes.buttonContainer}>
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
    isThereAnyProcessLoading: state.nwc.isThereAnyProcessLoading,
    processInProgress: state.nwc.processInProgress,
    timelineEvents: state.nwc.timelineEvents,
    settings: state.settings.general
});

const mapDispatchToProps = {
    isThereAnyNWCProcess,
    startNWCProcess,
    getNWCTimelineEvents,
    resetNWCTimelineEvents,
    getGeneralSettings
};

export default connect(mapStateToProps, mapDispatchToProps)(NWCExport);
