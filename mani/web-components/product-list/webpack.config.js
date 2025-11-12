const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');

const isProduction = process.env.NODE_ENV === 'production';

module.exports = {
    mode: isProduction ? 'production' : 'development',
    devServer: {
        port: 3001,
        hot: true, // enable hot module replacement
        headers: {
            'Access-Control-Allow-Origin': '*',
        },
    },
    entry: './src/index.js',
    output: {
        publicPath: isProduction ? 'auto' : 'http://localhost:3001/',
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'productList',
            filename: 'remoteEntry.js',
            exposes: {
                './ProductList': './src/product-list.js',
            },
            shared: {},
        }),
        new HtmlWebpackPlugin({
            template: './public/index.html',
        }),
    ]
}