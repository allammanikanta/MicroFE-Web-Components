const HtmlWebpackPlugin = require("html-webpack-plugin"); // for creating html file from template
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');

const isProduction = process.env.NODE_ENV === 'production';

module.exports = {
    mode: isProduction ? 'production' : 'development',
    devServer: {
        port: 3002,
        hot: true, // enable hot module replacement
        headers: {
            'Access-Control-Allow-Origin': '*',
        },
    },
    entry: './src/index.js',
    output: {
        publicPath: isProduction ? 'auto' : 'http://localhost:3002/',
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'shoppingCart',
            filename: 'remoteEntry.js',
            exposes: {
                './ShoppingCart': './src/shopping-cart.js',
            },
        }),
    new HtmlWebpackPlugin({
        template: './public/index.html',
    }),
    ],
}