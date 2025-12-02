import React, { useState, Fragment, useEffect } from 'react';
import clsx from 'clsx';
import PropTypes from 'prop-types';
import { makeStyles } from '@material-ui/styles';
import {Drawer, Paper, Typography, Divider, Avatar} from '@material-ui/core';
import { Hidden } from '@material-ui/core';
import useRouter from 'utils/useRouter';
import { Navigation } from 'components';
import CircularProgress from "@material-ui/core/CircularProgress";
import ExportIcon from '@material-ui/icons/GetApp';
import ImportIcon from '@material-ui/icons/Publish';
import SettingsIcon from '@material-ui/icons/Settings';
import DashboardIcon from '@material-ui/icons/Dashboard';
import * as jwtDecode from 'jwt-decode';

const useStyles = makeStyles(theme => ({
  root: {
    height: '100%',
    overflowY: 'auto'
  },
  content: {
    padding: theme.spacing(2)
  },
  profile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minHeight: 'fit-content'
  },
  avatar: {
    width: 60,
    height: 60
  },
  name: {
    marginTop: theme.spacing(1)
  },
  divider: {
    marginTop: theme.spacing(2)
  },
  navigation: {
    marginTop: theme.spacing(2)
  },
  loading: {
    width: theme.breakpoints.values.md,
    maxWidth: '100%',
    margin: '0 auto',
    padding: '80px 24px',
    [theme.breakpoints.up('md')]: {
      padding: '7 0px 24px'
    }
  }
}));

const NavBar = props => {
  const { openMobile, onMobileClose, className, ...rest } = props;
  const classes = useStyles();
  const router = useRouter();
  const [username, setUsername] = useState(null);

  useEffect(() => {
    if (openMobile) {
      onMobileClose && onMobileClose();
    }

    let token = jwtDecode(localStorage.getItem('token'));
    setUsername(token.username);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.location.pathname]);

  const renderMenu = () => {
    let pages = props.pages;

    if (pages.length === 0) return;

    let pagesWithIcons = pages.map(page => {
      let tempPage = { ...page};
      if (page.href === '/overview') {
        tempPage.icon = DashboardIcon;
      } else if (page.href === '/plexport'){
        tempPage.icon = ExportIcon;
      } else if (page.href === '/nwcexport'){
        tempPage.icon = ExportIcon;
      } else if (page.href === '/hpimport'){
        tempPage.icon = ImportIcon;
      } else if (page.href === '/settings'){
        tempPage.icon = SettingsIcon
      }
      return tempPage;
    });

    return (<Navigation
        component="div"
        key="Pages"
        pages={pagesWithIcons}
        title="Pages"
    />);
  };

  const navbarContent = (
    <div className={classes.content}>
      <div className={classes.profile}>
        <Avatar
          alt="Avatar"
          className={classes.avatar}
          src="/images/avatars/avatar.png"
        />
        <Typography
          className={classes.name}
          variant="h5"
        >
          { username }
        </Typography>
      </div>
      <Divider className={classes.divider} />
      <nav className={classes.navigation}>
        {
          props.loading ?
              <div className={classes.loading}>
                <Typography
                    align="center"
                    component="h2"
                    variant="subtitle1"
                >
                  <CircularProgress size={60}/>
                </Typography>
              </div> : renderMenu()
        }

      </nav>
    </div>
  );

  return (
    <Fragment>
      <Hidden lgUp>
        <Drawer
          anchor="left"
          onClose={onMobileClose}
          open={openMobile}
          variant="temporary"
        >
          <div
            {...rest}
            className={clsx(classes.root, className)}
          >
            {navbarContent}
          </div>
        </Drawer>
      </Hidden>
      <Hidden mdDown>
        <Paper
          {...rest}
          className={clsx(classes.root, className)}
          elevation={1}
          square
        >
          {navbarContent}
        </Paper>
      </Hidden>
    </Fragment>
  );
};

NavBar.propTypes = {
  className: PropTypes.string,
  onMobileClose: PropTypes.func,
  openMobile: PropTypes.bool,
  loading: PropTypes.number,
  pages: PropTypes.array
};

export default NavBar;
