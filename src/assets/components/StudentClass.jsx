import React from 'react';

class Welcome extends React.Component {

    //render is used to return class component
render() {
    return (
    <h1>Welcome to React{this.props.title}</h1>
    );
}
}

export default Welcome;