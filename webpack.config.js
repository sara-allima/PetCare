const path = require('path') // Acredito eu que seja o diretório raiz
const HtmlWebpackPlugin = require('html-webpack-plugin')

module.exports = {
    target: 'web',
    mode: 'development', // Define o ambiente de desenvolvimento

    entry: path.resolve(__dirname, 'src', 'index.js'), // Define arquivo inicial
    output: { // Define onde resultado será gerado
        filename: 'index.js',
        path: path.resolve(__dirname, 'dist')
    },

    module: {
        rules: [ // Define como processar os arquivos CSS
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader']
            }
        ]
    },

    plugins: [ // Adiciona funcionalidades ao Webpack
        new HtmlWebpackPlugin({
            template: path.resolve(__dirname, 'public', 'index.html')
        })
    ],

    devServer: { // Configura o servidor local
        static: './dist',
        port: 8080,
        open: true
    }

}