const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const path = require('path');
const glob = require('glob');

const entries = {};

function toKebabCase(value) {
  return value.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

glob.sync('./blocks/*/block.js').forEach((file) => {
  const name = toKebabCase(path.basename(path.dirname(file)));
  entries[`blocks/${name}`] = path.resolve(__dirname, file);
});

glob.sync('./assets/js/extensions/*.js').forEach((file) => {
  const name = path.basename(file, '.js');
  entries[`extensions/${name}`] = path.resolve(__dirname, file);
});

module.exports = {
  ...defaultConfig,
  entry: entries,
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: '[name].js'
  }
};
