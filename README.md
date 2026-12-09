# Mini Message Board using Express and EJS server side templating engine

## Simple message board project. Allows you to view a list of messages, open a message and create a new message. Features both server side and client side validation.

This project was created to combine knowledge of Routes, Controllers and Views in Express.js and follows the basic principles of the MVC pattern. It features the following:

- Use of app for express app for initialization and addition of routes to specific paths.
- Use of middleware chaining stored in middleware folder.
  - next(): used to pass control to the next middleware.
  - next(err): used to pass control to the error middleware.
- Use of Controllers, stored in controllers folders.
  - Controllers are used by routes to fulfill the requests.
  - Controllers use models to interact with the database.
  - Request handling
    - req.body
    - req.params
    - req.query
    - req.locals
  - Response handling
    - res.status()
    - res.send()
    - res.render()
    - res.redirect()
    - res.json()
- Custom errors for error handling by extending the Error class.
- Use of Models to handle database interaction (db folder with json files used as database just for this project).
- Use of express Router to organize routes into groups stored in routes folder. Handles GET and POST requests and attaches Controllers to route paths.
  - Featured route paths
    - /
    - /new
    - /:messageUser
    - /validate/:field
- Utils includes handleStorage file which exports functions readJSONfile and writeJSONfile which use fsPromises.readFile() and fsPromises.writeFile() to read and write JSON files. These are used as helpers by the Models in the models folder.
- Custom server side and client side validation.
  - Validation logic, rules and regex is included in validator folder. Validation and fieldValidation middleware use the validationResults and fieldValidationResults as helpers and then pass control to the next middleware.
- Use of Views to create server side HTML files by using EJS server side templating engine. Used by controllers to render pages. All EJS templates are included in views folder.
- Use of fetch API for client side validation.
- The public folder includes all static files of the project such as js files, css files and favicon.ico.
  - An empty favicon.ico file is also added to prevent GET requests related to favicon.ico file.
- Src folder includes all the server related files.

## Run this project

Ensure that you are using the correct node version:

```
nvm use
```

Install all the dependencies:

```
npm install
```

Create your own PostgreSQL database.
Save the following to your .env file

```
PORT=<port>

DATABASE_HOST=<host>
DATABASE_USER=<role_name>
DATABASE_NAME=<database_name>
DATABASE_PASSWORD=<role_password>
DATABASE_PORT=<postgresql_default_port>
DATABASE_URL=postgresql://<role_name>:<role_password>@<host>:<postgresql_default_port>/<database_name>
```

> [!WARNING]
> Do not forget to add your .env file into .gitignore.

Create necessary tables and insert initial values to database:

```
npm run populatedb
```

Run the project:

```
npm run dev
```

## Folder structure

mini-message-board/\
├─ node_modules/\
├─ public/\
│ ├─ js/\
│ │ ├─ newMessageValidation.js\
│ ├─ css/\
│ │ ├─ arrow.css\
│ │ ├─ button.css\
│ │ ├─ card.css\
│ │ ├─ error.css\
│ │ ├─ footer.css\
│ │ ├─ form.css\
│ │ ├─ main.css\
│ │ ├─ nav.css\
│ ├─ favicon.ico\
│ ├─ robots.txt\
│ ├─ sitemap.xml\
├─ src/\
│ ├─ controllers/\
│ │ ├─ messageController.js\
│ │ ├─ validationController.js\
│ ├─ db/\
│ │ ├─ config.json\
│ │ ├─ cleardb.js\
│ │ ├─ pool.js\
│ │ ├─ populatedb.js\
│ │ ├─ queries.js\
│ ├─ errors/\
│ │ ├─ CustomNotFoundError.js\
│ │ ├─ CustomValidationError.js\
│ ├─ middleware/\
│ │ ├─ configMiddleware.js\
│ │ ├─ fieldValidationMiddleware.js\
│ │ ├─ navigationMiddleware.js\
│ │ ├─ validationMiddleware.js\
│ ├─ models/\
│ │ ├─ configModel.js\
│ ├─ routes/\
│ │ ├─ messageRouter.js\
│ │ ├─ validationRouter.js\
│ ├─ views/\
│ │ ├─ dependencies/\
│ │ │ ├─ global.ejs\
│ │ │ ├─ home.ejs\
│ │ │ ├─ message.ejs\
│ │ │ ├─ new.ejs\
│ │ ├─ pages/\
│ │ │ ├─ home.ejs\
│ │ │ ├─ message.ejs\
│ │ │ ├─ new.ejs\
│ │ ├─ partials/\
│ │ │ ├─ date.ejs\
│ │ │ ├─ error.ejs\
│ │ │ ├─ footer.ejs\
│ │ │ ├─ form.ejs\
│ │ │ ├─ input.ejs\
│ │ │ ├─ messageCard.ejs\
│ │ │ ├─ navbar.ejs\
│ │ │ ├─ textarea.ejs\
│ │ │ ├─ time.ejs\
│ ├─ app.js\
├─ package-lock.json\
├─ package.json\
├─ README.md\
├─ server.js\
