## Лабораторная работа № 5

**Выполнил:** Хорт Анатолий, ИСТ-252т/2.

### Краткий отчёт

Для страниц авторизации и личного кабинета составлены схемы компонентных деревьев. Для каждого компонента определены ответственность и будущие props; выделены переиспользуемые поля ввода, поля профиля и элементы списка оценок. В React-проекте созданы 13 файлов-заготовок, проверены запуск Vite, обе стартовые страницы и сборка через `npm run build`.

### Компоненты страницы авторизации

![Дерево компонентов страницы авторизации](diagrams/login-components.png)

[Исходная схема SVG](diagrams/login-components.svg)

### Компоненты личного кабинета

![Дерево компонентов личного кабинета](diagrams/profile-components.png)

[Исходная схема SVG](diagrams/profile-components.svg)

### Запуск React-проекта

![Терминал с сообщением VITE ready](screenshots/vite-terminal.png)

![Стартовая страница Vite в Google Chrome](screenshots/vite-page.png)

[Лог реального запуска Vite](screenshots/vite-terminal.txt)

### Файлы компонентов

[Рабочий React-проект](../student-portal-starter/react-app) находится в общей папке проекта.
В `src/components` созданы `Header`, `LoginForm`, `InputField`, `RememberCheckbox`, `SubmitButton`, `LoginMessage`, `Footer`, `TabNav`, `ProfileCard`, `Avatar`, `ProfileField`, `GradesList` и `GradeItem`.

[Копия заготовок на момент сдачи лабораторной № 5](src/components) сохранена отдельно. Компоненты пока не подключены к `App.jsx`, как и предусмотрено заданием.

### Исправление зависимостей стартового комплекта

Для установки без конфликта зависимостей зафиксирована совместимая пара `@consta/uikit` — `5.33.3`, `@consta/icons` — `1.7.1`. Добавлен `package-lock.json`.
