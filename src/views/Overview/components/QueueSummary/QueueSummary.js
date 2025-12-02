import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import { makeStyles } from '@material-ui/styles';
import { Label } from 'components';
import { connect } from "react-redux";
import moment from "moment";
import {
  Card,
  CardContent,
  CardHeader,
  Divider,
  CircularProgress,
  colors,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@material-ui/core';
import { getQueueSummaryList, resetOverviewList } from "actions";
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
  noExecutionAlert: {
    width: theme.breakpoints.values.md,
    maxWidth: '100%',
    margin: '0 auto',
    padding: '40px 16px',
    [theme.breakpoints.up('md')]: {
      padding: '7 0px 24px'
    }
  },
}));

const QueueSummary = props => {
  const { className, queueList, loading } = props;
  const classes = useStyles();
  const [snackbar, setSnackbar] = useState({
    open: false,
    type: '',
    content: ''
  });

  useEffect(() => {
    props.getQueueSummaryList();
    return () => {
      props.resetOverviewList();
    }
  }, []);

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const renderBadge = (value) => {
    if (value === 1 || value === "1") {
      return (<Label color="#43a047">Yes</Label>);
    } else {
      return (<Label color="#e53935">No</Label>);
    }
  };

  const renderTable = () => {
    return (<div className={classes.inner}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Entity Code(s)</TableCell>
              <TableCell align="center">Period</TableCell>
              <TableCell align="center">Year</TableCell>
              <TableCell align="center">Execution Time</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {queueList.map((item, index) => (
              <TableRow
                hover
                key={index}
              >
                <TableCell>{item.ENTITY_CODE.split("|").join(", ")}</TableCell>
                <TableCell align="center">{item.PERIOD}</TableCell>
                <TableCell align="center">{item.YEAR}</TableCell>
                <TableCell align="center">{moment(item.EXEC_TIME).utc().local(true).format("YYYY-MM-DD HH:mm:ss")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>);
  }

  const renderList = () => {
    if (loading) {
      return (
        <>
          <CardHeader title="Executions in the Queue" />
          <Divider />
          <CardContent>
            {renderLoading()}
          </CardContent>
        </>
      )
    }


    return (<form>
      <CardHeader title="Executions in the Queue" />
      <Divider />
      <CardContent className={classes.content}>
        {queueList.length === 0 ? <div className={classes.noExecutionAlert}>
          <Typography variant="h3" component="h2" style={{ textAlign: 'center' }}>
            No executions in queue.
                </Typography>
        </div> : renderTable()}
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

QueueSummary.propTypes = {
  className: PropTypes.string
};

const mapStateToProps = (state) => ({
  queueList: state.overview.queueList,
  loading: state.overview.loadingQueue
});

const mapDispatchToProps = {
  getQueueSummaryList,
  resetOverviewList
};

export default connect(mapStateToProps, mapDispatchToProps)(QueueSummary);