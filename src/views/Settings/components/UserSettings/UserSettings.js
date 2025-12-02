import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Alert } from 'components';
import clsx from 'clsx';
import { makeStyles } from '@material-ui/styles';
import {
    Card,
    CardContent,
    CircularProgress,
    Chip,
    Dialog,
    DialogActions,
    DialogTitle,
    DialogContent,
    DialogContentText,
    Grid,
    Button,
    colors,
    Select,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Typography,
    TextField,
    Checkbox,
    ListItemText,
    MenuItem,
} from '@material-ui/core';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@material-ui/icons';
import md5 from 'md5';

const useStyles = makeStyles(theme => ({
    root: {},
    addButton: {
        color: theme.palette.white,
        backgroundColor: colors.green[600],
        '&:hover': {
            backgroundColor: colors.green[900]
        },
        marginBottom: 20,
        float: 'right'
    },
    deleteButton: {
        color: theme.palette.white,
        backgroundColor: colors.red[600],
        '&:hover': {
            backgroundColor: colors.red[900]
        }
    },
    margin: {
        margin: theme.spacing(1),
    },
    button: {
        margin: theme.spacing(1),
    },
    entitySelect: {
        marginTop: 15
    },
    entities: {
        display: 'flex',
        flexWrap: 'wrap'
    },
    entity: {
        margin: 2,
    },
    title: {
        fontSize: 26
    },
}));

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const initialFormState = { userId: "", username: "", password: "", email: "", authority: "None", entities: [] };
const initialAlertState = { show: false, title: "", content: "" };

const UserSettings = props => {
    const { className, loading, getUserSettings, users, onSubmitAddUser, onSubmitEditUser, onSubmitDeleteUser, entities } = props;
    const classes = useStyles();
    const [formValues, setFormValues] = useState(initialFormState);
    const [alert, setAlert] = useState(initialAlertState);
    const clearFormState = () => {
        setFormValues({ ...initialFormState });
        setAlert({ ...initialAlertState });
    }
    const [openAddModal, setOpenAddModal] = useState(false);
    const [openDeleteModal, setOpenDeleteModal] = useState(false);
    const [openEditModal, setOpenEditModal] = useState(false);
    const [processLoading, setProcessLoading] = useState(false);

    const handleChangeEntity = (event, child) => {
        let selectedEntity = child.props.value;
        if (formValues.entities.some(entity => entity.VALUE === selectedEntity.VALUE)) {
            let entities = event.target.value.filter(entity => entity.VALUE !== selectedEntity.VALUE);
            setFormValues({ ...formValues, entities });
        } else {
            setFormValues({ ...formValues, entities: event.target.value });
        }
    };

    useEffect(() => {
        getUserSettings();
    }, []);

    const setValues = (event) => {
        setFormValues({ ...formValues, [event.target.name]: event.target.value });
    };

    const handleOpenAddModal = () => {
        setOpenAddModal(true);
    };

    const handleCloseAddModal = () => {
        setOpenAddModal(false);
        setTimeout(() => {
            clearFormState();
        }, 300);
    };

    const handleOpenDeleteModal = (user) => {
        setFormValues({ ...formValues, userId: user['USER_ID'], username: user['USERNAME'], email: user['EMAIL'], authority: user['AUTHORITY'], entities: user['entities'] });
        setOpenDeleteModal(true);
    };

    const handleCloseDeleteModal = () => {
        setOpenDeleteModal(false);
        setTimeout(() => {
            clearFormState();
        }, 300);
    };

    const handleOpenEditModal = (user) => {
        let _user = Object.assign({}, user);
        let _entities = _user.entities;
        let entities = _entities.map(entity => {
            return { ...entity, NAME: entity.ENTITY_NAME, VALUE: entity.ENTITY_CODE }
        });
        setFormValues({ ...formValues, userId: user['USER_ID'], username: user['USERNAME'], email: user['EMAIL'], authority: user['AUTHORITY'], entities });
        setOpenEditModal(true);
    };

    const handleCloseEditModal = () => {
        setOpenEditModal(false);
        setTimeout(() => {
            clearFormState();
        }, 300);
    };

    const handleAddNewUser = () => {
        if (!formValues.username.trim() || !formValues.password.trim() || !formValues.email.trim() || formValues.authority.trim() === "None" || formValues.entities.length === 0) {
            setAlert({ show: true, title: "Fill in the blanks!", content: "Please fill in the user information required." });
            return;
        }
        setProcessLoading(true);
        setAlert({ ...alert, show: false });
        onSubmitAddUser({ ...formValues, password: md5(md5(formValues.password)) }).then(() => {
            setProcessLoading(false);
            setOpenAddModal(false);
            clearFormState();
            getUserSettings();
        }).catch(err => {
            console.error(err);
            setProcessLoading(false);
            if (err.response.data.code) {
                setAlert({ show: true, title: "Something went wrong!", content: err.response.data.message });
            } else {
                setAlert({ show: true, title: "Something went wrong!", content: "Error occurred while adding a user. Please try again later." });
            }
        })
    };

    const handleEditUser = () => {
        if (!formValues.username.trim() || formValues.authority === "None" || !formValues.email.trim() || formValues.entities.length === 0) {
            setAlert({ show: true, title: "Fill in the blanks!", content: "Please fill in the user information required." });
            return;
        }
        setProcessLoading(true);
        setAlert({ ...alert, show: false });
        let _formValues = Object.assign({}, formValues);
        if (_formValues.password.trim() === "") {
            delete _formValues['password'];
        } else {
            _formValues = { ...formValues, password: md5(md5(formValues.password)) }
        }
        onSubmitEditUser(_formValues).then(() => {
            setProcessLoading(false);
            setOpenEditModal(false);
            clearFormState();
            getUserSettings();
        }).catch(err => {
            console.error(err);
            setProcessLoading(false);
            if (err.response.data.code) {
                setAlert({ show: true, title: "Something went wrong!", content: err.response.data.message });
            } else {
                setAlert({ show: true, title: "Something went wrong!", content: "Error occurred while editing a user. Please try again later." });
            }
        })
    };

    const handleDeleteUser = () => {
        setProcessLoading(true);
        setAlert({ ...alert, show: false });
        onSubmitDeleteUser(formValues['userId']).then(() => {
            setProcessLoading(false);
            setOpenDeleteModal(false);
            clearFormState();
            getUserSettings();
        }).catch(err => {
            console.error(err);
            setProcessLoading(false);
            setAlert({ show: true, title: "Something went wrong!", content: "Error occurred while deleting a user. Please try again later." });
        });
    };

    const renderPermission = (permission) => {
        switch (permission) {
            case -1:
                return <Chip label="Admin" className={classes.margin} />;

            case 0:
                return <Chip label="Export, Import and Settings" className={classes.margin} />;

            case 1:
                return <Chip label="Export and Import Pages" className={classes.margin} />;

            case 2:
                return <Chip label="Only Import Pages" className={classes.margin} />;

            default:
                return <Chip label="None" className={classes.margin} />;
        }
    }

    const renderAddModal = () => {
        return (<Dialog
            open={openAddModal}
            keepMounted
            onClose={handleCloseAddModal}
            aria-labelledby="form-dialog-title"
            aria-describedby="form-dialog-title-description"
        >
            <DialogTitle id="form-dialog-title" disableTypography={true}>
                <Typography variant="h4" component="h2"> Add New User</Typography>
            </DialogTitle>
            <DialogContent>
                {alert.show ? <Alert message={alert.content} variant="warning" style={{ marginBottom: 15 }} /> : ""}
                <TextField
                    autoFocus
                    margin="dense"
                    name="username"
                    label="Username"
                    type="username"
                    variant="outlined"
                    onChange={setValues}
                    value={formValues.username}
                    fullWidth
                />
                <TextField
                    autoFocus
                    margin="dense"
                    name="password"
                    label="Password"
                    type="password"
                    variant="outlined"
                    onChange={setValues}
                    value={formValues.password}
                    className={classes.entitySelect}
                    fullWidth
                />
                <TextField
                    autoFocus
                    margin="dense"
                    name="email"
                    label="Email Address"
                    type="email"
                    variant="outlined"
                    onChange={setValues}
                    value={formValues.email}
                    className={classes.entitySelect}
                    fullWidth
                />
                <TextField
                    select
                    name="authority"
                    label="Permission"
                    value={formValues.authority}
                    onChange={setValues}
                    SelectProps={{
                        native: true,
                    }}
                    variant="outlined"
                    fullWidth
                    className={classes.entitySelect}
                >
                    <option value="None">Select a permission</option>
                    <option value="0">Export, Import and Settings</option>
                    <option value="1">Export and Import Pages</option>
                    <option value="2">Only Import Page</option>
                </TextField>
                <Select
                    labelId="mutiple-chip"
                    name="entities"
                    multiple
                    value={formValues.entities}
                    className={classes.entitySelect}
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
                                <Chip key={entity.VALUE} label={entity.NAME} className={classes.entity} />
                            ))}
                        </div>
                    )}
                    MenuProps={{
                        PaperProps: {
                            style: {
                                marginTop: 15 * formValues.entities.length + 1,
                                maxHeight: ITEM_HEIGHT * 6.5 + ITEM_PADDING_TOP,
                                width: 250,
                            },
                        },
                    }}
                >
                    {entities.map(entity => (
                        <MenuItem key={entity.VALUE} value={entity}>
                            <Checkbox checked={formValues.entities.some(selectedEntity => selectedEntity.VALUE === entity.VALUE)} />
                            <ListItemText primary={entity.NAME} />
                        </MenuItem>
                    ))}
                </Select>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCloseAddModal} color="primary" disabled={processLoading}>
                    Cancel
                </Button>
                <Button onClick={handleAddNewUser} color="primary" variant="contained" disabled={processLoading}>
                    {processLoading ? "Please wait..." : "Add"}
                </Button>
            </DialogActions>
        </Dialog>)
    }

    const renderEditModal = () => {
        return (<Dialog
            open={openEditModal}
            keepMounted
            onClose={handleCloseEditModal}
            aria-labelledby="form-dialog-title"
            aria-describedby="form-dialog-title-description"
        >
            <DialogTitle id="form-dialog-title" disableTypography={true}>
                <Typography variant="h4" component="h2"> Edit User{formValues.username ? `: ${formValues.username}` : ''}</Typography>
            </DialogTitle>
            <DialogContent>
                {alert.show ? <Alert message={alert.content} variant="warning" style={{ marginBottom: 15 }} /> : ""}
                <TextField
                    autoFocus
                    margin="dense"
                    name="username"
                    label="Username"
                    type="username"
                    variant="outlined"
                    onChange={setValues}
                    value={formValues.username}
                    fullWidth
                />
                <TextField
                    autoFocus
                    margin="dense"
                    name="password"
                    label="Password"
                    type="password"
                    variant="outlined"
                    onChange={setValues}
                    value={formValues.password}
                    className={classes.entitySelect}
                    fullWidth
                />
                <TextField
                    autoFocus
                    margin="dense"
                    name="email"
                    label="Email Address"
                    type="email"
                    variant="outlined"
                    onChange={setValues}
                    value={formValues.email}
                    className={classes.entitySelect}
                    fullWidth
                />
                <TextField
                    select
                    name="authority"
                    label="Permission"
                    value={formValues.authority}
                    onChange={setValues}
                    SelectProps={{
                        native: true,
                    }}
                    variant="outlined"
                    fullWidth
                    className={classes.entitySelect}
                >
                    <option value="None">Select a permission</option>
                    <option value="0">Export, Import and Settings</option>
                    <option value="1">Export and Import Pages</option>
                    <option value="2">Only Import Page</option>
                </TextField>
                <Select
                    labelId="mutiple-chip"
                    name="entities"
                    multiple
                    value={formValues.entities}
                    className={classes.entitySelect}
                    onChange={handleChangeEntity}
                    input={<TextField
                        label="Select Entity or Entities"
                        variant="outlined"
                        fullWidth>
                        <option></option>
                    </TextField>}
                    renderValue={selected => {
                        return (
                            <div className={classes.entities}>
                                {selected.map(entity => (
                                    <Chip key={entity.VALUE} label={entity.NAME} className={classes.entity} />
                                ))}
                            </div>
                        )
                    }}
                    MenuProps={{
                        PaperProps: {
                            style: {
                                marginTop: 15 * formValues.entities.length + 1,
                                maxHeight: ITEM_HEIGHT * 6.5 + ITEM_PADDING_TOP,
                                width: 250,
                            },
                        },
                    }}
                >
                    {entities.map(entity => (
                        <MenuItem key={entity.VALUE} value={entity}>
                            <Checkbox checked={formValues.entities.some(selectedEntity => selectedEntity.VALUE === entity.VALUE)} />
                            <ListItemText primary={entity.NAME} />
                        </MenuItem>
                    ))}
                </Select>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCloseEditModal} color="primary" disabled={processLoading}>
                    Cancel
                </Button>
                <Button onClick={handleEditUser} color="primary" variant="contained" disabled={processLoading}>
                    {processLoading ? "Please wait..." : "OK"}
                </Button>
            </DialogActions>
        </Dialog>)
    }

    const renderDeleteModal = () => {
        return (<Dialog
            open={openDeleteModal}
            keepMounted
            onClose={handleCloseDeleteModal}
            aria-labelledby="alert-dialog-slide-title"
            aria-describedby="alert-dialog-slide-description"
        >
            <DialogTitle id="alert-dialog-slide-title" disableTypography={true}>
                <Typography variant="h4" component="h2"> Delete the user{formValues.username ? ` "${formValues.username}"` : ""}?</Typography>
            </DialogTitle>
            <DialogContent>
                {alert.show ? <Alert message={alert.content} variant="warning" style={{ marginBottom: 15 }} /> : ""}
                <DialogContentText id="alert-dialog-slide-description">
                    Be careful! This action cannot be reverted. Would you like to delete the user{formValues.username ? ` "${formValues.username}"` : ""}?
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleCloseDeleteModal} color="primary" disabled={processLoading}>
                    Cancel
                </Button>
                <Button onClick={handleDeleteUser} color="primary" variant="contained" disabled={processLoading}>
                    {processLoading ? "Please wait..." : "Delete"}
                </Button>
            </DialogActions>
        </Dialog>)
    }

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

    return (<React.Fragment>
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
                        <Button
                            variant="contained"
                            size="small"
                            className={classes.addButton}
                            startIcon={<AddIcon />}
                            onClick={handleOpenAddModal}
                        >
                            Add user
                        </Button>
                        <Table aria-label="simple table">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Username</TableCell>
                                    <TableCell align="left">Email</TableCell>
                                    <TableCell align="center">Entities</TableCell>
                                    <TableCell align="center">Permission</TableCell>
                                    <TableCell align="center">Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {users.map((user, index) => (
                                    <TableRow key={index}>
                                        <TableCell component="th" scope="row">{user['USERNAME']}</TableCell>
                                        <TableCell align="left">
                                            {
                                                user['EMAIL'].split(';').map((email, index) => {
                                                    return (<span key={index}>{email}<br /></span>)
                                                })
                                            }
                                        </TableCell>
                                        <TableCell align="center">
                                            {
                                                user.entities.map((entity, index) => {
                                                    return (<Chip label={entity.ENTITY_NAME} key={index} className={classes.margin} />)
                                                })
                                            }
                                        </TableCell>
                                        <TableCell align="center">{renderPermission(user.AUTHORITY)}</TableCell>
                                        <TableCell align="center">
                                            <Button
                                                variant="contained"
                                                color="primary"
                                                size="small"
                                                className={classes.button}
                                                startIcon={<EditIcon />}
                                                onClick={() => handleOpenEditModal(user)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="contained"
                                                size="small"
                                                className={classes.deleteButton}
                                                startIcon={<DeleteIcon />}
                                                onClick={() => handleOpenDeleteModal(user)}
                                            >
                                                Delete
                                            </Button>

                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
        {renderAddModal()}
        {renderEditModal()}
        {renderDeleteModal()}
    </React.Fragment>
    );
};

UserSettings.propTypes = {
    className: PropTypes.string
};

export default UserSettings;
