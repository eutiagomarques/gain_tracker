module.exports = (api) => {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Bundles the migrations: `import sql from './0000_name.sql'` becomes a string.
    plugins: [['inline-import', { extensions: ['.sql'] }]],
  };
};
