import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import {makeStyles} from '@material-ui/styles';
import {Typography, colors} from '@material-ui/core';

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
    const {className, ...rest} = props;

    const classes = useStyles();

    return (
        <div
            {...rest}
            className={clsx(classes.root, className)}
        >
            <Typography
                component="h2"
                gutterBottom
                variant="overline"
            >
                Settings
            </Typography>
            <Typography
                component="h1"
                variant="h3"
            >
                Change Settings
            </Typography>
        </div>
    );
};

Header.propTypes = {
    className: PropTypes.string,
};

export default Header;
