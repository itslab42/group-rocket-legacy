const path = require('path'),
    HtmlWebpackPlugin = require('html-webpack-plugin'),
    CopyWebpackPlugin = require('copy-webpack-plugin'),
    MiniCssExtractPlugin = require("mini-css-extract-plugin"),
    OptimizeCssAssetsPlugin = require("optimize-css-assets-webpack-plugin"),
    TerserPlugin = require("terser-webpack-plugin"),
    { VueLoaderPlugin } = require('vue-loader'),
    { CleanWebpackPlugin } = require('clean-webpack-plugin');

// eslint-disable-next-line
function configGenerator(env) {
    const isDevMode = (env.mode === 'dev'),
        cssLocalIdentName = isDevMode ? '[name]__[local]' : '[hash:base64:5]',
        filesLocalIdentName = isDevMode ? '[name].[ext]' : '[contenthash:5].[ext]';

    return {
        mode: isDevMode ? 'development' : 'production',
        devtool: isDevMode ? 'source-map' : false,
        watch: isDevMode,
        entry: {
            background: './src/background.js',
            babel: '@babel/polyfill',
            content: './src/content',
            popup: './src/popup',
            options: './src/options',
        },
        output: {
            path: path.resolve(__dirname, 'dist'),
            filename: 'js/[name].js',
        },
        module: {
            rules: [
                {
                    test: /\.vue$/,
                    loader: 'vue-loader',
                    options: {
                        loaders: {
                            js: 'babel-loader'
                        }
                    }
                },
                {
                    test: /\.s[ac]ss$/,
                    use: [
                        MiniCssExtractPlugin.loader,
                        {
                            loader: 'css-loader',
                            options: {
                                modules: {
                                    compileType: "module",
                                    localIdentName: cssLocalIdentName
                                },
                            }
                        },
                        'sass-loader'
                    ]
                },
                {
                    test: /\.js$/,
                    exclude: /node_modules/,
                    use: [{
                        loader: 'babel-loader',
                    }],
                },
                {
                    test: /\.(png|jpe?g|gif|svg)$/,
                    use: [
                        {
                            loader: 'file-loader',
                            options: {
                                name: filesLocalIdentName,
                                outputPath: 'images',
                                esModule: false
                            }
                        }
                    ]
                },
                {
                    test: /\.css$/,
                    use: ['style-loader', 'css-loader']
                },
                {
                    test: /\.html$/,
                    loader: 'html-loader',
                    exclude: /node-modules/
                }
            ]
        },
        plugins: [
            new MiniCssExtractPlugin({
                filename: 'css/[name].css',
            }),
            new OptimizeCssAssetsPlugin(),
            new VueLoaderPlugin(),
            new CleanWebpackPlugin(),
            new CopyWebpackPlugin({
                patterns: [
                    {from: './public', to: './'},
                    {from: './src/manifest.json', to: 'manifest.json'}
                ],
            }),
            new HtmlWebpackPlugin({
                title: "Home - HelloWare Group Rocket",
                filename: "popup.html",
                template: path.resolve(__dirname, "public", "template.html"),
                chunks: ['popup']
            }),
            new HtmlWebpackPlugin({
                title: "Settings - HelloWare Group Rocket",
                filename: "options.html",
                template: path.resolve(__dirname, "public", "template.html"),
                chunks: ['babel', 'options']
            }),
        ],
        optimization: {
            minimize: !isDevMode,
            minimizer: [
                new TerserPlugin({
                    parallel: true,
                    terserOptions: {
                        output: {
                            ascii_only: true
                        },
                    },
                    extractComments: false
                }),
            ],
            mergeDuplicateChunks: true,
            moduleIds: "deterministic",
            sideEffects: false,
            runtimeChunk: 'single',
            splitChunks: {
                chunks: 'all',
                maxInitialRequests: Infinity,
                minSize: 0,
                cacheGroups: {
                    vendor: {
                        test: /[\\/]node_modules[\\/]/,
                        name(module) {
                            const packageName = module.context.match(/[\\/]node_modules[\\/](.*?)([\\/]|$)/)[1];
                            return `npm.${packageName.replace('@', '')}`;
                        },
                    },
                },
            },
        },
        resolve: {
            extensions: ['.js', '.vue'],
            alias: {
                '@': path.resolve(__dirname, "src"),
                '@config': path.resolve(__dirname, "src", "config"),
                '@public': path.resolve(__dirname, "public"),
                '@services': path.resolve(__dirname, "src", "services"),
            }
        }
    };
}

module.exports = configGenerator;
