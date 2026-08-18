import {combineReducers} from 'redux';
import tabReducer from './reducers/tabReducer';
import changeState from './reducers/registerReducer';
export default combineReducers({
  app: tabReducer,
  auth: changeState,
});
