import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function withRouter(Component) {
  return function RoutedComponent(props) {
    const params = useParams();
    const navigate = useNavigate();
    return <Component {...props} match={{ params }} navigate={navigate} />;
  };
}
