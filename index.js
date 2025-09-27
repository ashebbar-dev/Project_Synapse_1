import { registerRootComponent } from 'expo';
import { Text } from 'react-native';
import App from './Project Synapse front/App';

// Fix for missing Text component in App.js
Text.defaultProps = Text.defaultProps || {};
Text.defaultProps.allowFontScaling = false;

// Register the main component
registerRootComponent(App);