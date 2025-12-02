import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/styles';
import { Page } from 'components';
import { Redirect } from 'react-router-dom';
import {
    colors,
    Tabs, Tab, Divider, CircularProgress, Typography
} from '@material-ui/core';
import { ExecutionSummary, ImportSummary, QueueSummary, Header } from './components';
import * as jwtDecode from 'jwt-decode';

const useStyles = makeStyles(theme => ({
    root: {
        width: theme.breakpoints.values.lg,
        maxWidth: '100%',
        margin: '0 auto',
        padding: theme.spacing(3)
    },
    header: {
        marginBottom: theme.spacing(3),
    },
    loading: {
        width: theme.breakpoints.values.md,
        maxWidth: '100%',
        margin: '0 auto',
        padding: '80px 24px',
        [theme.breakpoints.up('md')]: {
            padding: '7 0px 24px'
        }
    },
    tabs: {
        marginTop: theme.spacing(3)
    },
    divider: {
        backgroundColor: colors.grey[300]
    },
    buttonContainer: {
        marginTop: theme.spacing(6),
        display: 'flex',
        justifyContent: 'center'
    },
    content: {
        marginTop: theme.spacing(3)
    }
}));

const Overview = (props) => {
    const { match, history } = props;
    const classes = useStyles();
    const { tab } = match.params;
    const [loading, setLoading] = useState(true);
    const [tabs, setTabs] = useState([{ value: 'executions', label: 'Execution Summary' }]);

    useEffect(() => {
        let token = jwtDecode(localStorage.getItem('token'));
        if (token.authority === 0 || token.authority === -1) {
            setTabs([
                { value: 'executions', label: 'Execution Summary' },
                { value: 'import', label: 'Import Execution Summary' },
                { value: 'queue', label: 'Executions in Queue' }
            ]);
        } else {
            setTabs([
                { value: 'executions', label: 'Execution Summary' },
                { value: 'queue', label: 'Executions in Queue' }
            ]);
        }
        setLoading(false);
    }, []);

    const handleTabsChange = (event, value) => {
        history.push(value);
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

    if (!tab) {
        return <Redirect to="/overview/executions" />;
    }

    if (!tabs.find(t => t.value === tab)) {
        return <Redirect to="/errors/error-404" />;
    }

    const renderPageContent = () => {
        return (<>
            <Header />
            <Tabs
                className={classes.tabs}
                onChange={handleTabsChange}
                scrollButtons="auto"
                value={tab}
                variant="scrollable"
            >
                {tabs.map(tab => (
                    <Tab
                        key={tab.value}
                        label={tab.label}
                        value={tab.value}
                    />
                ))}
            </Tabs>
            <Divider className={classes.divider} />
            <div className={classes.content}>
                {tab === 'executions' && <ExecutionSummary />}
                {tab === 'import' && <ImportSummary />}
                {tab === 'queue' && <QueueSummary />}
            </div>
        </>)
    };

    return (
        <Page
            className={classes.root}
            title="Overview"
        >
            {renderPageContent()}
        </Page>
    );
};


export default Overview;
