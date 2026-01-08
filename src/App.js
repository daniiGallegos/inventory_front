import { Helmet } from 'react-helmet';
import Body from './layout/body'
import { Provider } from 'react-redux';
import store from './store/store';

function App() {
  const title = 'REACT PROJECT'

  return(
    <Provider store={store}>
      <Helmet>
        <title> {title} </title>
      </Helmet>
      <Body />
    </Provider>
  )
}

export default App;