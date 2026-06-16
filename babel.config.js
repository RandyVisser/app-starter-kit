// babel.config.js
// Required config for Expo — don't edit this file.

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
  };
};
