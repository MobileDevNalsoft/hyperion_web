import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/styles';
import { Page } from 'components';
import { getOverviewExecution, getOverviewExecutionWithoutLoading, resetOverviewExecution } from "../../actions";
import { connect } from "react-redux";
import moment from "moment";
import CircularProgress from "@material-ui/core/CircularProgress";
import {
    Button,
    Typography
} from '@material-ui/core';
import CustomSnackbar from '../../components/CustomSnackbar';
import { Timeline } from './components'
import { Link as RouterLink } from 'react-router-dom';

const useStyles = makeStyles(theme => ({
    root: {
        width: theme.breakpoints.values.lg,
        maxWidth: '100%',
        margin: '0 auto',
        padding: theme.spacing(3)
    },
    header: {
        marginBottom: theme.spacing(3),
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
    subTitle: {
        marginTop: theme.spacing(1),
    },
    buttonContainer: {
        marginTop: theme.spacing(6),
        display: 'flex',
        justifyContent: 'center'
    }
}));

const OverviewLogDetails = (props) => {
    const classes = useStyles();
    const { execId } = props.match.params;
    var setIntervl = null;

    useEffect(() => {
        (async () => await props.getOverviewExecution(execId))();

        setIntervl = setInterval(async () => {
            await props.getOverviewExecutionWithoutLoading(execId);
        }, 5000);

        return () => {
            if (setIntervl) {
                clearInterval(setIntervl);
            }
            props.resetOverviewExecution();
        }
    }, [execId]);

    const [snackbar, setSnackbar] = useState({
        open: false,
        type: '',
        content: ''
    });

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    const renderPageHeader = () => {
        let { execution } = props;

        return (<div className={classes.header}>
            <Typography
                component="h2"
                gutterBottom
                variant="overline"
            >
                Overview
            </Typography>
            <Typography
                component="h1"
                variant="h3"
            >
                {execution.PROCESS_NAME} Details ({execution.EXEC_ID})
            </Typography>
            <Typography
                component="h5"
                variant="subtitle2"
                className={classes.subTitle}
            >
                Date: {moment(execution.EXEC_TIME).utc().local(true).format("YYYY-MM-DD HH:mm")}
            </Typography>
            <Typography
                component="h5"
                variant="subtitle2"
                className={classes.subTitle}
            >
                Status: {execution.EXEC_DESC}
            </Typography>
        </div>);
    };

    const renderLogs = () => {
        let { execution } = props;
        return (<Timeline items={execution.logs} />);
    };

    const renderPageContent = () => {
        if (Object.keys(props.execution).length > 0 && props.execution.logs.length === 0) {
            return (<div className={classes.loading}>
                <Typography variant="h3" component="h2" style={{ textAlign: 'center' }}>
                    No logs for the execution.
                </Typography>
                <div className={classes.buttonContainer}>
                    <Button
                        color="primary"
                        component={RouterLink}
                        to="/overview"
                        variant="outlined"
                    >
                        Back to Overview
                    </Button>
                </div>
            </div>)
        }

        return (
            <>
                {renderPageHeader()}
                {renderLogs()}
            </>
        )
    };

    return (
        <Page
            className={classes.root}
            title="Overview Log Details"
        >
            <CustomSnackbar
                onClose={handleSnackbarClose}
                open={snackbar.open}
                type={snackbar.type}
                content={snackbar.content}
            />
            {
                props.loadingDetails ?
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
    execution: state.overview.execution,
    loadingDetails: state.overview.loadingDetails
});

const mapDispatchToProps = {
    getOverviewExecution,
    getOverviewExecutionWithoutLoading,
    resetOverviewExecution
};

export default connect(mapStateToProps, mapDispatchToProps)(OverviewLogDetails);
