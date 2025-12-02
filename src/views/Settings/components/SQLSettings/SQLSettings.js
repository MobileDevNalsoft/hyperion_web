import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import { makeStyles } from '@material-ui/styles';
import {
    Card,
    CardContent,
    CardActions,
    CircularProgress,
    Grid,
    Button,
    Divider,
    TextField,
    Typography,
    colors
} from '@material-ui/core';

const useStyles = makeStyles(theme => ({
    root: {},
    saveButton: {
        color: theme.palette.white,
        backgroundColor: colors.green[600],
        '&:hover': {
            backgroundColor: colors.green[900]
        }
    },
    restoreButton: {
        color: theme.palette.white,
        backgroundColor: colors.lightBlue[600],
        '&:hover': {
            backgroundColor: colors.lightBlue[900]
        }
    },
    sqlTextArea: {
        width: '100%'
    }
}));

const SQLSettings = props => {
    const { className, saveLoading, loading, getSQLSettings, setting } = props;
    const classes = useStyles();
    const [value, setValue] = useState({});

    useEffect(() => {
        getSQLSettings();
    }, []);

    useEffect(() => {
        if (Object.keys(setting).length > 0) {
            setValue(JSON.stringify(setting, undefined, 2));
        }
    }, [loading]);

    const handleChange = event => {
        setValue(event.target.value);
    };

    const saveSettings = () => {
        props.onSubmit(value);
    };

    const handleRestoreDefault = () => {
        let defSetting = {
            "SQL_Prod": {
                "user": "sa",
                "password": "pass",
                "server": "ip",
                "database": "db"
            },
            "SQL_Test": {
                "user": "sa",
                "password": "pass",
                "server": "ip",
                "database": "db"
            }
        };
        setValue(JSON.stringify(defSetting, undefined, 2));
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

    return (
        <Card
            className={clsx(classes.root, className)}
        >
            <CardContent>
                <Grid
                    container
                    spacing={3}
                >
                    <Grid
                        item
                        md={12}
                        sm={12}
                        xs={12}
                    >
                        <TextField className={classes.sqlTextArea}
                            id="outlined-multiline-static"
                            label="SQL Settings"
                            multiline
                            rows="15"
                            value={value}
                            onChange={(e) => handleChange(e)}
                            variant="outlined"
                        />
                    </Grid>
                </Grid>
            </CardContent>
            <Divider />
            <CardActions>
                <Button
                    className={classes.saveButton}
                    variant="contained"
                    onClick={saveSettings}
                    disabled={saveLoading}
                >
                    {saveLoading ? "Saving changes..." : "Save changes"}
                </Button>
                <Button
                    className={classes.restoreButton}
                    variant="contained"
                    onClick={handleRestoreDefault}
                    disabled={saveLoading}
                >
                    Restore to Defaults
                </Button>
            </CardActions>
        </Card>
    );
};

SQLSettings.propTypes = {
    className: PropTypes.string
};

export default SQLSettings;
