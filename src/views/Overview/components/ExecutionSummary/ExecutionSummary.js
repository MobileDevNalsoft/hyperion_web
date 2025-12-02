import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import { makeStyles, withStyles } from '@material-ui/styles';
import { Label } from 'components';
import { connect } from "react-redux";
import moment from "moment";
import { Link as RouterLink } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardHeader,
  Divider,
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
import { getOverviewList, getOverviewListByFilter, resetOverviewList, stopImportProcess, stopPLProcess, stopNWCProcess } from "actions";
import CustomSnackbar from 'components/CustomSnackbar';
import PerfectScrollbar from 'react-perfect-scrollbar';
import StopIcon from '@material-ui/icons/Stop';
import { red } from '@material-ui/core/colors';
import * as jwtDecode from 'jwt-decode';

const ColorButton = withStyles((theme) => ({
  root: {
    color: red[500],
    borderColor: red[500],
    '&:hover': {
      color: 'white',
      backgroundColor: red[500],
    }
  },
}))(Button);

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
  filterButton: {

    width: '60%',
    height: '90%'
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
  noExecutionAlert: {
    width: theme.breakpoints.values.md,
    maxWidth: '100%',
    margin: '0 auto',
    padding: '40px 16px',
    [theme.breakpoints.up('md')]: {
      padding: '7 0px 24px'
    }
  },
  btnStopExecution: {
    color: theme.palette.red,
    '&:hover': {
      backgroundColor: colors.red[900]
    }
  }
}));

const ExecutionSummary = props => {
  const { className, executionList, stopImportProcess, stopPLProcess, stopNWCProcess } = props;
  const classes = useStyles();
  const [snackbar, setSnackbar] = useState({
    open: false,
    type: '',
    content: ''
  });
  const [status, setStatus] = useState("All");

  useEffect(() => {
    props.getOverviewList();
    return () => {
      props.resetOverviewList();
    }
  }, []);

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleFilterExecutions = () => {
    if (status === "All") {
      props.getOverviewList()
        .then()
        .catch(err => {
          setSnackbar({
            ...snackbar,
            open: true,
            type: 'error',
            content: 'Error occurred while getting execution list!'
          });
        });
    } else {
      props.getOverviewListByFilter(`?status=${status}`)
        .then()
        .catch(err => {
          setSnackbar({
            ...snackbar,
            open: true,
            type: 'error',
            content: 'Error occurred while getting execution list!'
          });
        });
    }

  };

  const handleStopExecution = (exec) => {
    let execId = exec.EXEC_ID;
    let typeId = exec.EXEC_TYPE_ID;

    // P&L
    if (typeId === 1) {
      stopPLProcess({ execId, typeId }).then(() => {
        setSnackbar({
          ...snackbar,
          open: true,
          type: 'success',
          content: `Successfully stopped the execution. Execution ID: ${execId}.`
        });
        props.getOverviewList();
      }).catch(error => {
        setSnackbar({
          ...snackbar,
          open: true,
          type: 'error',
          content: `Error occurred while stopping the execution. Execution ID: ${execId}.`
        });
      });
    }

    // NWC
    if (typeId === 2) {
      stopNWCProcess({ execId, typeId }).then(() => {
        setSnackbar({
          ...snackbar,
          open: true,
          type: 'success',
          content: `Successfully stopped the execution. Execution ID: ${execId}.`
        });
        props.getOverviewList();
      }).catch(error => {
        setSnackbar({
          ...snackbar,
          open: true,
          type: 'error',
          content: `Error occurred while stopping the execution. Execution ID: ${execId}.`
        });
      });
    }

    // Import
    if (typeId === 3) {
      stopImportProcess({ execId, typeId }).then(() => {
        setSnackbar({
          ...snackbar,
          open: true,
          type: 'success',
          content: `Successfully stopped the execution. Execution ID: ${execId}.`
        });
        props.getOverviewList();
      }).catch(error => {
        setSnackbar({
          ...snackbar,
          open: true,
          type: 'error',
          content: `Error occurred while stopping the execution. Execution ID: ${execId}.`
        });
      });
    }
  }

  const renderExecutionStatus = (status) => {
    switch (status) {
      case "Succeeded":
        return (<Label color="#43a047">{status}</Label>);

      case "Started":
        return (<Label color="#fbc02d">{status}</Label>);

      case "Failed":
        return (<Label color="#e53935">{status}</Label>);

      case "Stopped":
        return (<Label color="#e53935">{status}</Label>);

      default:
        return (<Label color="#e53935">{status}</Label>);
    }
  };

  const renderStopButton = (item) => {
    let token = jwtDecode(localStorage.getItem('token'));
    
    if ((token.authority === 0 || token.authority === -1) && item.EXEC_DESC === "Started") {
      return <ColorButton
          variant="outlined"
          size="small"
          onClick={() => handleStopExecution(item)}
          style={{ marginLeft: 15 }}
          startIcon={<StopIcon />}
        >
          Stop
        </ColorButton>;
    } else {
      return "";
    }
  }

  const renderFilterOptions = () => {
    return (<Grid
      container
      spacing={4}
      style={{ marginBottom: 15 }}
      justify="center"
    >
      <Grid
        item
        md={3}
        xs={6}
      >
        <TextField
          fullWidth
          label="Select Execution Status"
          name="status"
          onChange={event => setStatus(event.target.value)}
          select
          // eslint-disable-next-line react/jsx-sort-props
          SelectProps={{ native: true }}
          value={status}
          variant="outlined"
        >
          <option value="All">All</option>
          <option value="Started">Started</option>
          <option value="Succeeded">Succeeded</option>
          <option value="Failed">Failed</option>
        </TextField>
      </Grid>
      <Grid
        item
        md={3}
        xs={6}
        style={{ paddingTop: 21 }}
      >
        <Button
          className={classes.filterButton}
          type="button"
          color="primary"
          variant="outlined"
          onClick={handleFilterExecutions}
        >
          Filter
         </Button>
      </Grid>
    </Grid>);
  }

  const renderList = () => {
    if (props.loading) {
      return (
        <>
          <CardHeader title="Execution Summary" />
          <Divider />
          <CardContent>
            {renderLoading()}
          </CardContent>
        </>
      )
    }

    if (executionList.length === 0) {
      return (
        <>
          <CardHeader title="Execution Summary" />
          <Divider />
          <CardContent>
            {renderFilterOptions()}
            <div className={classes.noExecutionAlert}>
              <Typography variant="h3" component="h2" style={{ textAlign: 'center' }}>
                No executions found.
                </Typography>
            </div>
          </CardContent>
        </>
      )
    }

    return (<form>
      <CardHeader title="Execution Summary" />
      <Divider />
      <CardContent className={classes.content}>
        {renderFilterOptions()}
        <PerfectScrollbar options={{ suppressScrollY: true }}>
          <div className={classes.inner}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Exec ID</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="center">Status</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {executionList.map(execution => (
                  <TableRow
                    hover
                    key={execution.EXEC_ID}
                  >
                    <TableCell>{execution.EXEC_ID}</TableCell>
                    <TableCell>{execution.PROCESS_NAME}</TableCell>
                    <TableCell>{moment(execution.EXEC_TIME).utc().local(true).format("YYYY-MM-DD HH:mm:ss")}</TableCell>
                    <TableCell align="center">{renderExecutionStatus(execution.EXEC_DESC)}</TableCell>
                    <TableCell align="center">
                      <Button
                        color="primary"
                        variant="outlined"
                        component={RouterLink}
                        size="small"
                        to={`/overview/logs/${execution.EXEC_ID}`}
                        style={{ marginLeft: 15 }}
                      >
                        View Logs
                      </Button>
                      {renderStopButton(execution)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </PerfectScrollbar>
      </CardContent>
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
        {renderList()}
      </Card>
    </>
  );
};

ExecutionSummary.propTypes = {
  className: PropTypes.string
};

const mapStateToProps = (state) => ({
  executionList: state.overview.executionList,
  loading: state.overview.loadingExecutionSummary
});

const mapDispatchToProps = {
  getOverviewList,
  getOverviewListByFilter,
  resetOverviewList,
  stopImportProcess,
  stopPLProcess,
  stopNWCProcess
};

export default connect(mapStateToProps, mapDispatchToProps)(ExecutionSummary);