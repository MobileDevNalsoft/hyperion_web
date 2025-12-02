import { combineReducers } from 'redux';

import sessionReducer from './sessionReducer';
import authReducer from './authReducer';
import nwcReducer from './nwcReducer';
import plReducer from './plReducer';
import hpReducer from './hpReducer';
import settingsReducer from './settingsReducer';
import overviewReducer from './overviewReducer';
import usersReducer from './usersReducer';

const rootReducer = combineReducers({
  session: sessionReducer,
  auth: authReducer,
  nwc: nwcReducer,
  pl: plReducer,
  hp: hpReducer,
  settings: settingsReducer,
  overview: overviewReducer,
  users: usersReducer,
});

export default rootReducer;
