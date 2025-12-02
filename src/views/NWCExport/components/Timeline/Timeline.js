import React, {useEffect, useRef} from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';
import {makeStyles} from '@material-ui/styles';
import {Typography} from '@material-ui/core';
import {VerticalTimeline, VerticalTimelineElement} from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import {PlayArrow, InfoOutlined, CheckCircleOutline, ErrorOutline, DoneAll} from '@material-ui/icons';
import moment from 'moment';

const useStyles = makeStyles(theme => ({
        root: {},
        inner: {
            padding: theme.spacing(6, 3),
            width: theme.breakpoints.values.lg,
            maxWidth: '100%',
            margin: '0 auto'
        },
        content: {
            marginTop: theme.spacing(6)
        },
        title: {
            fontSize: '16px',
            fontFamily:
                '"Inconsolata", "Menlo", "Consolas", monospace',
        }
        ,
        description: {
            fontSize: '14px',
        }
    }))
;

const TimelineComponent = props => {
    const {items, className, process, ...rest} = props;
    const classes = useStyles();
    const itemsEndRef = useRef(null)

    const scrollToBottom = () => {
        itemsEndRef.current.scrollIntoView({behavior: "smooth"})
    }

    useEffect(scrollToBottom, [items]);

    const renderIcon = (type) => {
        switch (type) {
            case "START":
                return <PlayArrow/>;

            case "INFO":
                return <InfoOutlined/>;

            case "ERROR":
                return <ErrorOutline/>;

            case "SUCCESS":
                return <CheckCircleOutline/>;

            case "CLOSED":
                return <DoneAll/>;

            default:
                return <InfoOutlined/>;
        }
    };

    const renderIconStyle = (type) => {
        switch (type) {
            case "START":
                return {
                    backgroundColor: '#4caf50',
                    color: '#FFF'
                };

            case "INFO":
                return {
                    backgroundColor: '#2196f3',
                    color: '#FFF'
                };

            case "ERROR":
                return {
                    backgroundColor: '#d32f2f',
                    color: '#FFF'
                };

            case "SUCCESS":
                return {
                    backgroundColor: '#4caf50',
                    color: '#FFF'
                };

            case "CLOSED":
                return {
                    backgroundColor: '#4caf50',
                    color: '#FFF'
                };

            default:
                return {
                    backgroundColor: '#2196f3',
                    color: '#FFF'
                };
        }
    };

    const renderTimelineEvents = () => {
        return items.map((item) => {
            return (<VerticalTimelineElement
                className="vertical-timeline-element--work"
                contentArrowStyle={{borderRight: '7px solid rgb(33, 150, 243)'}}
                date={moment(item.ETL_DATETIME).utc().local(true).format('YYYY-MM-DD HH:mm:ss')}
                iconStyle={renderIconStyle(item.LOG_TYPE)}
                icon={renderIcon(item.LOG_TYPE)}
                key={item.LOG_ID}
            >
                <h3 className={classes.title}>{item.PROCESS_NAME.split('_').join(' ')}</h3>
                <p className={classes.description}>
                    {item.PROCESS_DESC}
                </p>
            </VerticalTimelineElement>)
        });
    }

    return (
        <div
            {...rest}
            className={clsx(classes.root, className)}
        >

            <div className={classes.inner}>
                <Typography
                    align="center"
                    variant="h3"
                >
                    {process.PROCESS_NAME} Details
                </Typography>
                <div className={classes.content}>
                    <VerticalTimeline layout="1-column">
                        {renderTimelineEvents()}
                        <div ref={itemsEndRef}/>
                    </VerticalTimeline>
                </div>
            </div>

        </div>
    );
};

TimelineComponent.propTypes = {
    className: PropTypes.string
};

export default TimelineComponent;
