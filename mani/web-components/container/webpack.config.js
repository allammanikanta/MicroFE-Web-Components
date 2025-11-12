const HtmlWebpackPlugin = require("html-webpack-plugin");
const ModuleFederationPlugin = require('webpack/lib/container/ModuleFederationPlugin');

const isProduction = process.env.NODE_ENV === 'production';
const productListUrl = process.env.PRODUCT_LIST_URL || 'http://localhost:3001';
const shoppingCartUrl = process.env.SHOPPING_CART_URL || 'http://localhost:3002';
module.exports = {
    mode: isProduction ? 'production' : 'development',
    devServer: {
        port: 3000,
        hot: true, // enable hot module replacement
    },
    entry: './src/index.js',
    output: {
        publicPath: isProduction ? 'auto' : 'http://localhost:3000/',
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'container',
            remotes: {
                productList: `productList@${productListUrl}/remoteEntry.js`,
                shoppingCart: `shoppingCart@${shoppingCartUrl}/remoteEntry.js`,
            },
            shared: {}
        }),
        new HtmlWebpackPlugin({
            template: './index.html',
        }),
    ]
}