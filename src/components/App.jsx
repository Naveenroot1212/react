import agent from '../agent';
import Header from './Header';
import React from 'react';
import { connect } from 'react-redux';
import { APP_LOAD, REDIRECT } from '../constants/actionTypes';
import { Route, Routes, useNavigate, useParams } from 'react-router-dom';
import Article from '../components/Article';
import Editor from '../components/Editor';
import Home from '../components/Home';
import Login from '../components/Login';
import Profile from '../components/Profile';
import ProfileFavorites from '../components/ProfileFavorites';
import Register from '../components/Register';
import Settings from '../components/Settings';

const WithRouteParams = ({ Component }) => {
  const params = useParams();
  return <Component match={{ params }} />;
};

const mapStateToProps = state => {
  return {
    appLoaded: state.common.appLoaded,
    appName: state.common.appName,
    currentUser: state.common.currentUser,
    redirectTo: state.common.redirectTo
  }};

const mapDispatchToProps = dispatch => ({
  onLoad: (payload, token) =>
    dispatch({ type: APP_LOAD, payload, token, skipTracking: true }),
  onRedirect: () =>
    dispatch({ type: REDIRECT })
});

class App extends React.Component {
  componentDidUpdate(previousProps) {
    if (this.props.redirectTo && this.props.redirectTo !== previousProps.redirectTo) {
      this.props.navigate(this.props.redirectTo);
      this.props.onRedirect();
    }
  }

  componentDidMount() {
    const token = window.localStorage.getItem('jwt');
    if (token) {
      agent.setToken(token);
    }

    this.props.onLoad(token ? agent.Auth.current() : null, token);
  }

  render() {
    if (this.props.appLoaded) {
      return (
        <div>
          <Header
            appName={this.props.appName}
            currentUser={this.props.currentUser} />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/editor/:slug" element={<WithRouteParams Component={Editor} />} />
              <Route path="/editor" element={<Editor match={{ params: {} }} />} />
              <Route path="/article/:id" element={<WithRouteParams Component={Article} />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/@:username/favorites" element={<WithRouteParams Component={ProfileFavorites} />} />
              <Route path="/@:username" element={<WithRouteParams Component={Profile} />} />
            </Routes>
        </div>
      );
    }
    return (
      <div>
        <Header
          appName={this.props.appName}
          currentUser={this.props.currentUser} />
      </div>
    );
  }
}

// App.contextTypes = {
//   router: PropTypes.object.isRequired
// };

const AppWithNavigation = props => {
  const navigate = useNavigate();
  return <App {...props} navigate={navigate} />;
};

export default connect(mapStateToProps, mapDispatchToProps)(AppWithNavigation);
