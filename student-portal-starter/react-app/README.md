# react-app

Стартовый React-проект на Vite после лабораторной работы № 5.

## Запуск

Откройте PowerShell и выполните:

```powershell
cd "C:\Users\antory\Desktop\labs\student-portal-starter\react-app"
npm.cmd install
npm.cmd run dev
```

Откройте адрес из терминала, обычно `http://localhost:5173`.
На стартовой странице отображается «Главная страница», по адресу `/login` — «Авторизация».
Заготовки компонентов пока не подключены к страницам: это соответствует лабораторной № 5.

## Проверка сборки

```powershell
npm.cmd run build
```

## Структура

```text
src/
  main.jsx
  App.jsx
  pages/
    HomePage.jsx
    LoginPage.jsx
  components/
    Header.jsx
    LoginForm.jsx
    InputField.jsx
    RememberCheckbox.jsx
    SubmitButton.jsx
    LoginMessage.jsx
    Footer.jsx
    TabNav.jsx
    ProfileCard.jsx
    Avatar.jsx
    ProfileField.jsx
    GradesList.jsx
    GradeItem.jsx
  store/
```

В каждом новом компоненте есть функция с соответствующим именем, простая разметка и `export default`.
Схемы компонентов и материалы для сдачи находятся в `../../lab5`.

## Зависимости

Для совместимости исходного комплекта зафиксированы `@consta/uikit` версии `5.33.3` и `@consta/icons` версии `1.7.1`.
Более новые версии этих пакетов из исходных диапазонов требовали другую версию Reatom и приводили к `ERESOLVE` при установке.
Создан `package-lock.json`, чтобы сохранять установленные версии зависимостей.

Папки `node_modules` и `dist` в Git не добавляются. `package.json` и `package-lock.json` должны храниться в репозитории.
