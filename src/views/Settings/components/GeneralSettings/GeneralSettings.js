import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import { makeStyles } from '@material-ui/styles';
import { Alert } from 'components';
import config from '../../../../config.json';
import {
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Divider,
  Dialog,
  DialogActions,
  DialogTitle,
  DialogContent,
  DialogContentText,
  CircularProgress,
  Grid,
  Button,
  colors,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  TextField,
} from '@material-ui/core';
import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@material-ui/icons';
import { addEntity, editEntity, deleteEntity, getGeneralSettings, getAllEntities, saveGeneralSettings, resetSettings } from "actions";
import { connect } from "react-redux";
import CustomSnackbar from 'components/CustomSnackbar';

const useStyles = makeStyles(theme => ({
  root: {
    marginBottom: 30
  },
  addButton: {
    color: theme.palette.white,
    backgroundColor: colors.green[600],
    '&:hover': {
      backgroundColor: colors.green[900]
    }
  },
  saveButton: {
    color: theme.palette.white,
    backgroundColor: colors.green[600],
    '&:hover': {
      backgroundColor: colors.green[900]
    }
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
  entityListTitle: {
    textAlign: "center",
    marginTop: 15,
    marginBottom: -25,
  },
  input: {
    marginTop: 20,
  },
}));

const initialFormState = { year: "", month: "", environment: "" };
const initialEntityState = { entities: [], entityCode: "", entityName: "" };
const initialAlertState = { show: false, title: "", content: "" };
const years = ["2019", "2020", "2021", "2022", "2023", "2024", "2025"];
const months = config.months;
const GeneralSettings = props => {
  const { className } = props;
  const classes = useStyles();
  const [formValues, setFormValues] = useState(initialFormState);
  const [entityValues, setEntityValues] = useState(initialEntityState);
  const [alert, setAlert] = useState(initialAlertState);
  const [modal, setModal] = useState({ type: '', show: false });
  const [processLoading, setProcessLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    type: '',
    content: ''
  });

  useEffect(() => {
    getSettings();
    getEntitySettings();
  }, []);

  useEffect(() => {
    if (modal.show === false) {
      setTimeout(() => {
        setAlert({ ...alert, show: false });
      }, 300);
    }
  }, [modal]);

  const getSettings = () => {
    props.getGeneralSettings().then(generalSettings => {
      setFormValues({ ...formValues, ...generalSettings })
    });
  };

  const getEntitySettings = () => {
    props.getAllEntities().then(entities => {
      setEntityValues({ ...entityValues, entities })
    });
  }

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const onSubmitGeneralSettings = async (value) => {
    try {
      await props.saveGeneralSettings(value);
      setSnackbar({
        ...snackbar,
        open: true,
        type: 'success',
        content: 'General Settings successfully saved!'
      });
    } catch (error) {
      setSnackbar({
        ...snackbar,
        open: true,
        type: 'error',
        content: 'Error occurred while saving General Settings, please check settings.'
      });
    }
  };

  const onSubmitAddEntity = async (value) => {
    return new Promise(async (resolve, reject) => {
      try {
        props.addEntity(value).then(() => {
          setSnackbar({
            ...snackbar,
            open: true,
            type: 'success',
            content: 'Entity is successfully added!'
          });
          getEntitySettings();
          resolve();
        }).catch(error => {
          reject(error);
        });
      } catch (error) {
        setSnackbar({
          ...snackbar,
          open: true,
          type: 'error',
          content: 'Error occurred while adding entity, please try again later.'
        });
        reject(error);
      }
    })
  };

  const onSubmitEditEntity = async (value) => {
    return new Promise(async (resolve, reject) => {
      try {
        props.editEntity(value).then(() => {
          setSnackbar({
            ...snackbar,
            open: true,
            type: 'success',
            content: 'Entity is successfully edited!'
          });
          getEntitySettings();
          resolve();
        }).catch(error => {
          reject(error);
        });
      } catch (error) {
        setSnackbar({
          ...snackbar,
          open: true,
          type: 'error',
          content: 'Error occurred while editing entity, please try again later.'
        });
        reject(error);
      }
    })
  };

  const onSubmitDeleteEntity = async (entityCode) => {
    return new Promise(async (resolve, reject) => {
      try {
        props.deleteEntity(entityCode).then(() => {
          setSnackbar({
            ...snackbar,
            open: true,
            type: 'success',
            content: 'Entity is successfully deleted!'
          });
          getEntitySettings();
          resolve();
        }).catch(error => {
          reject(error);
        });
      } catch (error) {
        setSnackbar({
          ...snackbar,
          open: true,
          type: 'error',
          content: 'Error occurred while deleting entity, please try again later.'
        });
        reject(error);
      }
    })
  };

  const handleChangeFormValues = event => {
    setFormValues({ ...formValues, [event.target.name]: event.target.value });
  };

  const handleChangeEntityValues = event => {
    setEntityValues({ ...entityValues, [event.target.name]: event.target.value });
  };

  const handleOpenModal = (type, entity) => {
    if (type === 'add') {
      setEntityValues({ ...entityValues, entityName: "", entityCode: "" });
      setModal({ type: 'add', show: true });
    } else if (type === 'edit') {
      setEntityValues({ ...entityValues, entityCode: entity['VALUE'], entityName: entity['NAME'] });
      setModal({ type: 'edit', show: true });
    } else {
      setEntityValues({ ...entityValues, entityCode: entity['VALUE'], entityName: entity['NAME'] });
      setModal({ type: 'delete', show: true });
    }
  };

  const handleCloseModal = () => {
    setModal({ ...modal, show: false });
  };

  const handleAddEntity = () => {
    if (entityValues.entityCode.trim() === "" || entityValues.entityName.trim() === "") {
      setAlert({ show: true, title: "Fill in the blanks!", content: "Please fill in the entity information required." });
      return;
    }
    setProcessLoading(true);
    setAlert({ ...alert, show: false });
    onSubmitAddEntity({ name: entityValues.entityName, code: entityValues.entityCode }).then(() => {
      setProcessLoading(false);
      handleCloseModal();
      getGeneralSettings();
    }).catch(err => {
      console.error(err);
      setProcessLoading(false);
      setAlert({ show: true, title: "Something went wrong!", content: "Error occurred while adding an entity. Please try again later." });
    })
  };

  const handleEditEntity = () => {
    if (entityValues.entityCode.trim() === "" || entityValues.entityName.trim() === "") {
      setAlert({ show: true, title: "Fill in the blanks!", content: "Please fill in the entity information required." });
      return;
    }
    setProcessLoading(true);
    setAlert({ ...alert, show: false });
    onSubmitEditEntity({ entityCode: entityValues.entityCode, entityName: entityValues.entityName, }).then(() => {
      setProcessLoading(false);
      handleCloseModal();
      getGeneralSettings();
    }).catch(err => {
      console.error(err);
      setProcessLoading(false);
      setAlert({ show: true, title: "Something went wrong!", content: "Error occurred while editing an entity. Please try again later." });
    });
  };

  const handleDeleteEntity = () => {
    setProcessLoading(true);
    setAlert({ ...alert, show: false });
    onSubmitDeleteEntity(entityValues.entityCode).then(() => {
      setProcessLoading(false);
      handleCloseModal();
      getGeneralSettings();
    }).catch(err => {
      console.error(err);
      setProcessLoading(false);
      setAlert({ show: true, title: "Something went wrong!", content: "Error occurred while deleting an entity. Please try again later." });
    });
  };

  const handleSaveSettings = () => {
    setProcessLoading(true);
    setAlert({ ...alert, show: false });
    onSubmitGeneralSettings({ year: formValues.year, month: formValues.month, environment: formValues.environment }).then(() => {
      setProcessLoading(false);
      handleCloseModal();
    }).catch(err => {
      console.error(err);
      setProcessLoading(false);
      setAlert({ show: true, title: "Something went wrong!", content: "Error occurred while saving General Settings. Please try again later." });
    });
  };


  const renderAddModal = () => {
    return (<Dialog
      open={modal.type === 'add' && modal.show}
      keepMounted
      onClose={handleCloseModal}
      aria-labelledby="form-dialog-title"
      aria-describedby="form-dialog-title-description"
    >
      <DialogTitle id="form-dialog-title" disableTypography={true}>
        <Typography variant="h4" component="h2"> Add Entity</Typography>
      </DialogTitle>
      <DialogContent>
        {alert.show ? <Alert message={alert.content} variant="warning" style={{ marginBottom: 15 }} /> : ""}
        <TextField
          autoFocus
          name="entityCode"
          label="Entity Code"
          type="text"
          variant="outlined"
          onChange={handleChangeEntityValues}
          value={entityValues.entityCode}
          fullWidth
        />
        <TextField
          autoFocus
          name="entityName"
          label="Entity Name"
          type="text"
          variant="outlined"
          onChange={handleChangeEntityValues}
          value={entityValues.entityName}
          className={classes.input}
          fullWidth
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCloseModal} color="primary" disabled={processLoading}>
          Cancel
        </Button>
        <Button onClick={handleAddEntity} color="primary" variant="contained" disabled={processLoading}>
          {processLoading ? "Please wait..." : "Add"}
        </Button>
      </DialogActions>
    </Dialog>)
  }

  const renderEditModal = () => {
    return (<Dialog
      open={modal.type === 'edit' && modal.show}
      keepMounted
      onClose={handleCloseModal}
      aria-labelledby="form-dialog-title"
      aria-describedby="form-dialog-title-description"
    >
      <DialogTitle id="form-dialog-title" disableTypography={true}>
        <Typography variant="h4" component="h2"> Edit Entity{entityValues.entityCode ? `: ${entityValues.entityCode}` : ''}</Typography>
      </DialogTitle>
      <DialogContent>
        {alert.show ? <Alert message={alert.content} variant="warning" style={{ marginBottom: 15 }} /> : ""}
        <TextField
          autoFocus
          name="entityCode"
          label="Entity Code"
          type="text"
          variant="outlined"
          onChange={handleChangeEntityValues}
          value={entityValues.entityCode}
          disabled={true}
          fullWidth
        />
        <TextField
          autoFocus
          name="entityName"
          label="Entity Name"
          type="text"
          variant="outlined"
          onChange={handleChangeEntityValues}
          value={entityValues.entityName}
          className={classes.input}
          fullWidth
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCloseModal} color="primary" disabled={processLoading}>
          Cancel
        </Button>
        <Button onClick={handleEditEntity} color="primary" variant="contained" disabled={processLoading}>
          {processLoading ? "Please wait..." : "OK"}
        </Button>
      </DialogActions>
    </Dialog>)
  }

  const renderDeleteModal = () => {
    return (<Dialog
      open={modal.type === 'delete' && modal.show}
      keepMounted
      onClose={handleCloseModal}
      aria-labelledby="alert-dialog-slide-title"
      aria-describedby="alert-dialog-slide-description"
    >
      <DialogTitle id="alert-dialog-slide-title" disableTypography={true}>
        <Typography variant="h4" component="h2"> Delete the entity{entityValues.entityName ? ` "${entityValues.entityName}"` : ""}?</Typography>
      </DialogTitle>
      <DialogContent>
        {alert.show ? <Alert message={alert.content} variant="warning" style={{ marginBottom: 15 }} /> : ""}
        <DialogContentText id="alert-dialog-slide-description">
          Be careful! Would you like to delete the user{entityValues.entityName ? ` "${entityValues.entityName}"` : ""}?
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCloseModal} color="primary" disabled={processLoading}>
          Cancel
        </Button>
        <Button onClick={handleDeleteEntity} color="primary" variant="contained" disabled={processLoading}>
          {processLoading ? "Please wait..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>)
  }

  const renderEntitySettings = () => {
    if (props.loadingEntity) {
      return (
        <>
          <CardHeader title="Entity Settings" />
          <Divider />
          <CardContent>
            {renderLoading()}
          </CardContent>
        </>
      )
    }

    return (<form>
      <CardHeader title="Entity Settings" />
      <Divider />
      <CardContent>
        <Grid
          container
          spacing={4}
        >
          <Grid item xs={12} md={12}>
            <div style={{ textAlign: "right", marginBottom: 25 }}>
              <Button
                className={classes.addButton}
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => handleOpenModal('add')}
              >
                Add Entity
              </Button>
            </div>
            <Card>
              <div className={classes.inner}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Entity Name</TableCell>
                      <TableCell>Entity Code</TableCell>
                      <TableCell align="center">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {entityValues.entities.map(item => (
                      <TableRow key={item.VALUE}>
                        <TableCell>{item.NAME}</TableCell>
                        <TableCell>{item.VALUE}</TableCell>
                        <TableCell align="center">
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            className={classes.button}
                            onClick={() => handleOpenModal('edit', item)}
                            startIcon={<EditIcon />}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            className={classes.deleteButton}
                            onClick={() => handleOpenModal('delete', item)}
                            startIcon={<DeleteIcon />}
                          >
                            Delete
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </Grid>
        </Grid>
      </CardContent>
    </form>);
  }

  const renderGeneralSettings = () => {
    if (props.loadingSettings) {
      return (
        <>
          <CardHeader title="General Settings" />
          <Divider />
          <CardContent>
            {renderLoading()}
          </CardContent>
        </>
      )
    }

    return (<form>
      <CardHeader title="General Settings" />
      <Divider />
      <CardContent>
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
              onChange={handleChangeFormValues}
              select
              // eslint-disable-next-line react/jsx-sort-props
              SelectProps={{ native: true }}
              value={formValues.month}
              variant="outlined"
              helperText="Selected month will be shown in other pages (Import, Export)."
            >
              {months.map(month => (
                <option key={month.value} value={month.value}>{month.name}</option>
              ))}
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
              onChange={handleChangeFormValues}
              select
              // eslint-disable-next-line react/jsx-sort-props
              SelectProps={{ native: true }}
              value={formValues.year}
              variant="outlined"
              helperText="Selected year will be shown in other pages (Import, Export)."
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </TextField>
          </Grid>
          <Grid
            item
            md={4}
            xs={12}
          >
            <TextField
              fullWidth
              label="Select Environment"
              name="environment"
              onChange={handleChangeFormValues}
              select
              // eslint-disable-next-line react/jsx-sort-props
              SelectProps={{ native: true }}
              value={formValues.environment}
              variant="outlined"
              helperText="Select a environment where Hyperion Planning jobs will be executed."
            >
              <option value="prod">Production</option>
              <option value="test">Test</option>
            </TextField>
          </Grid>
        </Grid>
      </CardContent>
      <Divider />
      <CardActions>
        <Button
          className={classes.saveButton}
          type="button"
          variant="contained"
          onClick={handleSaveSettings}
          disabled={processLoading}
        >
          {processLoading ? "Please wait..." : "Save Changes"}
        </Button>
      </CardActions>
    </form>);
  }

  const renderLoading = () => {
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
    <>
      <CustomSnackbar
        onClose={handleSnackbarClose}
        open={snackbar.open}
        type={snackbar.type}
        content={snackbar.content}
      />
      <Card className={clsx(classes.root, className)}>
        {renderGeneralSettings()}
      </Card>
      <Card className={clsx(classes.root, className)}>
        {renderEntitySettings()}
      </Card>
      {renderAddModal()}
      {renderEditModal()}
      {renderDeleteModal()}
    </>
  );
};

GeneralSettings.propTypes = {
  className: PropTypes.string
};

const mapStateToProps = (state) => ({
  loadingSettings: state.settings.loading,
  loadingEntity: state.hp.isThereAnyProcessLoading,
  generalSettings: state.settings.general,
  entities: state.hp.entities
});

const mapDispatchToProps = {
  addEntity,
  editEntity,
  deleteEntity,
  getGeneralSettings,
  getAllEntities,
  saveGeneralSettings,
  resetSettings
};


export default connect(mapStateToProps, mapDispatchToProps)(GeneralSettings);