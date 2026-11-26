const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const { CleanWebpackPlugin } = require("clean-webpack-plugin");

module.exports = (env, argv) => {
  // Проверяем, в каком режиме запущена сборка
  const isProduction = argv.mode === "production";

  const config = {
    // Точка входа в приложение. Webpack начнёт строить граф зависимостей отсюда.
    entry: "./src/index.ts",

    // Куда и как помещать результат сборки
    output: {
      path: path.resolve(__dirname, "dist"), // Абсолютный путь к директории
      filename: isProduction ? "[name].[contenthash].js" : "[name].js", // Имя файла бандла
      // [name] - имя чанка (по умолчанию 'main'), [contenthash] - хэш от содержимого файла
    },

    // Настройки, влияющие на нормализацию путей и разрешение модулей
    resolve: {
      extensions: [".ts", ".js"], // Какие расширения файлов разрешать импортировать без указания расширения
      alias: {
        "@modules": path.resolve(__dirname, "./src/modules/"), // Алиасы для путей, как в tsconfig.json
      },
    },

    // Модули и правила их обработки (лоадеры)
    module: {
      rules: [
        // Правило для обработки TypeScript файлов
        {
          test: /\.ts$/, // Регулярное выражение: применяется ко всем файлам с расширением .ts
          use: "ts-loader", // Какой лоадер использовать
          exclude: /node_modules/, // Что исключать из обработки
        },
        // Правило для обработки CSS файлов
        {
          test: /\.css$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : "style-loader",
            "css-loader",
          ],
          // Важен порядок! Webpack применяет лоадеры справа налево.
          // Сначала 'css-loader' прочитает CSS-файл, затем 'style-loader' вставит его в DOM.
          // В продакшене вместо 'style-loader' используем MiniCssExtractPlugin для выноса CSS в отдельный файл.
        },
      ],
    },

    // Плагины - это классы с более широкими возможностями, чем лоадеры
    plugins: [
      // Плагин, который очищает папку dist перед каждой сборкой
      new CleanWebpackPlugin(),

      // Плагин, который генерирует HTML-файл и автоматически добавляет в него ссылки на JS и CSS бандлы
      new HtmlWebpackPlugin({
        template: "./public/index.html", // Используем наш HTML как шаблон
        minify: isProduction, // Минифицировать HTML в продакшене
      }),

      // В продакшен-режиме добавляем плагин для извлечения CSS
      ...(isProduction
        ? [new MiniCssExtractPlugin({ filename: "[name].[contenthash].css" })]
        : []),
    ],

    // Настройка сервера для разработки
    devServer: {
      static: {
        directory: path.join(__dirname, "dist"), // Директория для раздачи статики
      },
      port: 3000, // Порт
      open: true, // Автоматически открывать браузер
      hot: true, // Включить Hot Module Replacement (Горячую замену модулей)
    },

    // Карты исходного кода (source maps) помогают в отладке, показывая оригинальный TS-код в инструментах разработчика
    devtool: isProduction ? "source-map" : "eval-cheap-module-source-map",
  };

  return config;
};
