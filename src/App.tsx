import { FC } from 'react';
import { Provider } from 'react-redux';
import { store } from './api';
import { MainPage } from './pages/MainPage';

const App: FC = () =>  {
  return (
      <Provider store={store}>
        <MainPage/>
      </Provider>
  )
}

export default App
