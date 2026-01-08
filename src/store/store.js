import { applyMiddleware, createStore} from 'redux';
import thunk from 'redux-thunk';
import rootReducer from './reducers'
import { sessionService } from 'redux-react-session';
import { composeWithDevTools } from '@redux-devtools/extension';

export const middlewares = [thunk];

const store = createStore(
    rootReducer,
    composeWithDevTools(applyMiddleware(middlewares[0]))
);

sessionService.initSessionService(store);

export default store;
