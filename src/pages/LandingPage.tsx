import React from 'react';
import MyComponent from '../components/MyComponent';

const LandingPage: React.FC = () => {
    return (
        <div>
            <h1>Welcome to My Component App</h1>
            <MyComponent />
            <p>This is the landing page of the application.</p>
        </div>
    );
};

export default LandingPage;