import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import { makeStyles } from '@material-ui/styles';
import {
    Typography,
    Grid,
    Button,
    Card,
    Divider,
    CardContent,
    TextField,
    CardActions, colors,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions
} from '@material-ui/core';
import config from 'config.json';

const useStyles = makeStyles(theme => ({
    root: {},
    header: {
        width: theme.breakpoints.values.md,
        maxWidth: '100%',
        margin: '0 auto',
        padding: '50px 24px',
        [theme.breakpoints.up('md')]: {
            padding: '7 0px 24px'
        }
    },
    mediaContainer: {
        margin: '0 auto',
        maxWidth: 1600,
        padding: theme.spacing(0, 2),
        overflow: 'hidden'
    },
    media: {
        width: '100%'
    },
    divider: {
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        padding: theme.spacing(2)
    },
    saveButton: {
        color: theme.palette.white,
        backgroundColor: colors.green[600],
        '&:hover': {
            backgroundColor: colors.green[900]
        }
    },
    title: {
        marginBottom: theme.spacing(4)
    },
    notes: {
        marginTop: theme.spacing(4)
    },
    modalContent: {
        fontSize: 16,
        lineHeight: 1.6
    }
}));

const Header = props => {
    const { className, onSubmit, startLoading, process, settings } = props;
    const classes = useStyles();
    const months = config.months;
    const [showModal, setShowModal] = useState(false);
    const [values, setValues] = useState({
        month: { name: "January", value: "Jan" },
        year: "2020"
    });

    useEffect(() => {
        if (settings && Object.keys(settings).length > 0) {
            let month = months.find(mth => mth.value === settings.month);
            setValues({ ...values, ...settings, month });
        }
    }, [settings]);

    const handleChange = event => {
        event.persist();

        setValues({
            ...values,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = event => {
        event.preventDefault();
        setShowModal(false);
        onSubmit({ month: values.month.value, year: values.year });
    };

    const renderModal = () => {
        return (<Dialog
            open={showModal}
            keepMounted
            onClose={() => setShowModal(false)}
            aria-labelledby="form-dialog-title"
            aria-describedby="form-dialog-title-description"
        >
            <DialogTitle id="form-dialog-title" disableTypography={true}>
                <Typography variant="h4" component="h2"> Are you sure?</Typography>
            </DialogTitle>
            <DialogContent>
                <DialogContentText id="alert-dialog-description" className={classes.modalContent}>
                    Please make sure that P&L export process is completed before execute the NWC export.
                    Are you still sure to start the NWC process?
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => setShowModal(false)} color="primary" disabled={startLoading}>
                    Cancel
            </Button>
                <Button onClick={handleSubmit} color="primary" variant="contained" disabled={startLoading}>
                    {startLoading ? 'PROCESS STARTING, PLEASE WAIT' : 'Yes'}
                </Button>
            </DialogActions>
        </Dialog>)
    }

    const renderProcessExists = () => {
        return (<>
            <div className={classes.header}>
                <Typography
                    align="center"
                    gutterBottom
                    variant="h1"
                >
                    {process.PROCESS_NAME} is in progress!
                </Typography>
                <Typography
                    align="center"
                    component="h2"
                    variant="subtitle1"
                >
                    Please wait for the process to finish before you start a new process.<br />
                    You can follow up the execution in the <b>Overview</b> page.<br />
                </Typography>
            </div>
            <div className={classes.divider}></div>
        </>)
    };

    const renderPeriodSelection = () => {
        return (<>
            <div className={classes.header}>
                <Card>
                    <CardContent>
                        <Typography
                            className={classes.title}
                            align="center"
                            gutterBottom
                            variant="h2"
                        >
                            Select a period to start NWC Export process.
                            </Typography>
                        <Grid
                            container
                            spacing={4}
                        >
                            <Grid
                                item
                                md={6}
                                xs={12}
                            >
                                <TextField
                                    fullWidth
                                    label="Select Month"
                                    name="month"
                                    onChange={handleChange}
                                    select
                                    // eslint-disable-next-line react/jsx-sort-props
                                    SelectProps={{ native: true }}
                                    value={values.state}
                                    variant="outlined"
                                >
                                    <option value={values.month.value}>{values.month.name}</option>
                                </TextField>
                            </Grid>
                            <Grid
                                item
                                md={6}
                                xs={12}
                            >
                                <TextField
                                    fullWidth
                                    label="Select Year"
                                    name="year"
                                    onChange={handleChange}
                                    select
                                    // eslint-disable-next-line react/jsx-sort-props
                                    SelectProps={{ native: true }}
                                    value={values.state}
                                    variant="outlined"
                                >
                                    <option value={values.year}>{values.year}</option>
                                </TextField>
                            </Grid>
                        </Grid>
                    </CardContent>
                    <Divider />
                    <CardActions>
                        <Button
                            className={classes.saveButton}
                            type="button"
                            onClick={() => setShowModal(true)}
                            variant="contained"
                            disabled={startLoading}
                        >
                            {startLoading ? 'PROCESS STARTING, PLEASE WAIT' : 'START EXPORT PROCESS'}
                        </Button>
                    </CardActions>
                </Card>
            </div>
        </>)
    };

    return (
        <div className={clsx(classes.root, className)}>
            {renderModal()}
            {props.processExists ? renderProcessExists() : renderPeriodSelection()}
        </div>
    );
};

Header.propTypes = {
    className: PropTypes.string,
    processExists: PropTypes.bool
};

export default Header;
