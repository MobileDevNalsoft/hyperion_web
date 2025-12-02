import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import { makeStyles } from '@material-ui/styles';
import { Label } from 'components';
import { connect } from "react-redux";
import moment from "moment";
import {
  Button,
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
import { getImportSummaryList, resetOverviewList } from "actions";
import CustomSnackbar from 'components/CustomSnackbar';
import { Link as RouterLink } from 'react-router-dom';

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

const ImportSummary = props => {
  const { className, importSummaryList, loading } = props;
  const classes = useStyles();
  const [snackbar, setSnackbar] = useState({
    open: false,
    type: '',
    content: ''
  });

  useEffect(() => {
    props.getImportSummaryList();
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
    return ( <div className={classes.inner}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Cluster Desc</TableCell>
              <TableCell>Entity Code</TableCell>
              <TableCell>Entity Name</TableCell>
              <TableCell>Year</TableCell>
              <TableCell>Period</TableCell>
              <TableCell>Last Execution Time</TableCell>
              <TableCell align="center">Last Execution ID</TableCell>
              <TableCell align="center">Logs</TableCell>
              <TableCell align="center">Data Validated</TableCell>
              <TableCell align="center">Imported</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {importSummaryList.map((item, index) => (
              <TableRow
                hover
                key={index}
              >
                <TableCell>{item.CLUSTER_DESC}</TableCell>
                <TableCell>{item.ENTITY_CODE}</TableCell>
                <TableCell>{item.ENTITY_NAME}</TableCell>
                <TableCell>{item.YEAR}</TableCell>
                <TableCell>{item.PERIOD}</TableCell>
                <TableCell>{moment(item.LAST_EXECUTION_TIME).utc().local(true).format("YYYY-MM-DD HH:mm:ss")}</TableCell>
                <TableCell align="center">{item.LAST_EXECUTION_ID}</TableCell>
                <TableCell align="center">
                      <Button
                        color="primary"
                        variant="outlined"
                        component={RouterLink}
                        size="small"
                        to={`/overview/logs/${item.LAST_EXECUTION_ID}`}
                        disabled={!item.LAST_EXECUTION_ID}
                      >
                        View Logs</Button>
                    </TableCell>
                <TableCell align="center">{renderBadge(item.IS_DATA_VALIDATED)}</TableCell>
                <TableCell align="center">{renderBadge(item.IS_IMPORTED)}</TableCell>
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
          <CardHeader title="Import Execution Summary" />
          <Divider />
          <CardContent>
            {renderLoading()}
          </CardContent>
        </>
      )
    }

    return (<form>
      <CardHeader title="Import Execution Summary" />
      <Divider />
      <CardContent className={classes.content}>
        {importSummaryList.length === 0 ? <div className={classes.noExecutionAlert}>
          <Typography variant="h3" component="h2" style={{ textAlign: 'center' }}>
            No records found.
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

ImportSummary.propTypes = {
  className: PropTypes.string
};

const mapStateToProps = (state) => ({
  importSummaryList: state.overview.importSummaryList,
  loading: state.overview.loadingImportSummary
});

const mapDispatchToProps = {
  getImportSummaryList,
  resetOverviewList
};

export default connect(mapStateToProps, mapDispatchToProps)(ImportSummary);