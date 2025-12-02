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
    CardActions,
    colors,
    Select,
    MenuItem,
    Chip,
    Checkbox,
    ListItemText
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
    entities: {
        display: 'flex',
        flexWrap: 'wrap',
    },
    entity: {
        margin: 2,
    },
    selectEntityLabel: {
        fontSize: 10
    }
}));

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;

const Header = props => {
    const { className, onSubmit, startLoading, entities, settings } = props;
    const classes = useStyles();
    const months = config.months;
    const [selectedEntities, setSelectedEntities] = React.useState([]);
    const [values, setValues] = useState({
        month: { name: "January", value: "Jan" },
        year: "2020",
        entities: []
    });

    useEffect(() => {
        if (settings && Object.keys(settings).length > 0) {
            let month = months.find(mth => mth.value === settings.month);
            setValues({ ...values, ...settings, month, entities: selectedEntities.map(entity => entity.VALUE) });
        }
    }, [settings, selectedEntities]);

    const handleChangeEntity = (event, child) => {
        let selectedEntity = child.props.value;
        if (selectedEntity === "All") {
            if (entities.length === selectedEntities.length) {
                setSelectedEntities([]);
            } else {
                setSelectedEntities(entities);
            }
        } else {
            if (selectedEntities.some(entity => entity.VALUE === selectedEntity.VALUE)) {
                setSelectedEntities(event.target.value.filter(entity => entity.VALUE !== selectedEntity.VALUE))
            } else {
                setSelectedEntities(event.target.value);
            }
        }
    };

    const handleChange = event => {
        event.persist();

        setValues({
            ...values,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = event => {
        event.preventDefault();
        onSubmit({ month: values.month.value, year: values.year, entities: values.entities });
    };

    const renderProcessExists = () => {
        return (<>
            <div className={classes.header}>
                <Typography
                    align="center"
                    gutterBottom
                    variant="h1"
                >
                    Your execution is already in progress!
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
                                Select a period and entity to start import data to Hyperion Planning.
                            </Typography>
                            <Grid
                                container
                                spacing={4}
                            >
                                <Grid
                                    item
                                    md={4}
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
                                        value={values.month}
                                        variant="outlined"
                                    >
                                        <option value={values.month.value}>{values.month.name}</option>
                                    </TextField>
                                </Grid>
                                <Grid
                                    item
                                    md={4}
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
                                        value={values.year}
                                        variant="outlined"
                                    >
                                        <option value={values.year}>{values.year}</option>
                                    </TextField>
                                </Grid>
                                <Grid
                                    item
                                    md={4}
                                    xs={12}
                                >
                                    <Select
                                        labelId="mutiple-chip"
                                        id="mutiple-chip"
                                        multiple
                                        value={selectedEntities}
                                        onChange={handleChangeEntity}
                                        input={<TextField
                                            label="Select Entity or Entities"
                                            variant="outlined"
                                            fullWidth>
                                            <option></option>
                                        </TextField>}
                                        renderValue={selected => (
                                            <div className={classes.entities}>
                                                {selected.map(entity => (
                                                    <Chip key={entity.value} label={`${entity.NAME} (${entity.VALUE})`} className={classes.entity} />
                                                ))}
                                            </div>
                                        )}
                                        MenuProps={{
                                            PaperProps: {
                                                style: {
                                                    marginTop: 15 * selectedEntities.length + 1,
                                                    maxHeight: ITEM_HEIGHT * 6.5 + ITEM_PADDING_TOP,
                                                    width: 250,
                                                },
                                            },
                                        }}
                                    >
                                        <MenuItem value="All">
                                            <Checkbox checked={selectedEntities.length > 0 && selectedEntities.length === entities.length} />
                                            <ListItemText primary="Select All" />
                                        </MenuItem>
                                        {entities.map(entity => (
                                            <MenuItem key={entity.VALUE} value={entity}>
                                                <Checkbox checked={selectedEntities.some(selectedEntity => selectedEntity.VALUE === entity.VALUE)} />
                                                <ListItemText primary={`${entity.NAME} (${entity.VALUE})`} />
                                            </MenuItem>
                                        ))}
                                    </Select>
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
                                {startLoading ? 'PROCESS STARTING, PLEASE WAIT' : 'START IMPORT PROCESS'}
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
