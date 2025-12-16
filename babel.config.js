const fs = require('fs');

const envFile = fs.existsSync('.env') ? '.env' : '.env.example';

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module:react-native-dotenv',
      {
        moduleName: '@env',
        path: envFile,
        allowUndefined: true,
      },
    ],
  ],
};
