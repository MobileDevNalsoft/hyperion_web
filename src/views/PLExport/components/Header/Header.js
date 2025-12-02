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
    CardActions, colors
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
    }
}));

const Header = props => {
    const { className, onSubmit, startLoading, process, settings } = props;
    const classes = useStyles();
    const months = config.months;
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
        onSubmit({ month: values.month.value, year: values.year });
    };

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
                    <form onSubmit={handleSubmit}>
                        <CardContent>
                            <Typography
                                className={classes.title}
                                align="center"
                                gutterBottom
                                variant="h2"
                            >
                                Select a period to start P&L Export process.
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
                                type="submit"
                                variant="contained"
                                disabled={startLoading}
                            >
                                {startLoading ? 'PROCESS STARTING, PLEASE WAIT' : 'START EXPORT PROCESS'}
                            </Button>
                        </CardActions>
                    </form>
                </Card>

            </div>
        </>)
    };

    return (
        <div
            className={clsx(classes.root, className)}
        >
            {props.processExists ? renderProcessExists() : renderPeriodSelection()}
        </div>
    );
};

Header.propTypes = {
    className: PropTypes.string,
    processExists: PropTypes.bool
};

export default Header;
