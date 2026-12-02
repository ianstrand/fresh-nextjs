const sourcebit = require('sourcebit');

const sourcebitConfig = require('./sourcebit.js');

sourcebit.fetch(sourcebitConfig);

module.exports = {
    // Build a fully static site into the "out" folder (replaces the old "next export" command)
    output: 'export',
    trailingSlash: true,
    images: {
        unoptimized: true
    },
    // The theme's .eslintrc.json can't parse JSX; skip linting during builds like Next 10 did
    eslint: {
        ignoreDuringBuilds: true
    },
    webpack: (config, { webpack }) => {
        // Tell webpack to ignore watching content files in the content folder.
        // Otherwise webpack receompiles the app and refreshes the whole page.
        // Instead, the src/pages/[...slug].js uses the "withRemoteDataUpdates"
        // function to update the content on the page without refreshing the
        // whole page
        config.plugins.push(new webpack.WatchIgnorePlugin({ paths: [/\/content\//] }));
        return config;
    }
};
