import React from 'react';
import PropTypes from 'prop-types';
import {makeStyles} from '@material-ui/styles';
import {Snackbar, SnackbarContent, colors} from '@material-ui/core';
import CheckCircleIcon from '@material-ui/icons/CheckCircleOutlined';
import ErrorOutlineIcon from '@material-ui/icons/ErrorOutline';

const useStyles = makeStyles(theme => ({
    content_success: {
        backgroundColor: colors.green[600]
    },
    content_error: {
        backgroundColor: colors.red[700]
    },
    message: {
        display: 'flex',
        alignItems: 'center'
    },
    icon: {
        marginRight: theme.spacing(2)
    }
}));

const CustomSnackbar = props => {
    const {open, onClose, content, type} = props;
    const classes = useStyles();

    return (
        <Snackbar
            anchorOrigin={{
                vertical: 'top',
                horizontal: 'center'
            }}
            autoHideDuration={5000}
            onClose={onClose}
            open={open}
        >
            <SnackbarContent
                className={type === 'error' ? classes.content_error : classes.content_success}
                message={
                    <span className={classes.message}>
                        {type === 'error' ? <ErrorOutlineIcon className={classes.icon}/> :
                            <CheckCircleIcon className={classes.icon}/>}
                        {content}
                    </span>
                }
                variant="h6"
            />
        </Snackbar>
    );
};

CustomSnackbar.propTypes = {
    onClose: PropTypes.func.isRequired,
    open: PropTypes.bool.isRequired
};

CustomSnackbar.defaultProps = {
    open: true,
    onClose: () => {
    }
};

export default CustomSnackbar;
