const { Client } = require("pg");
const { loadEnvFile } = require("node:process");

loadEnvFile();

const SQL = `
    CREATE TABLE IF NOT EXISTS settings (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        key TEXT NOT NULL UNIQUE,
        value TEXT
    );

    INSERT INTO settings (key, value) VALUES
        ('appTitle', 'Mini Message Board'),
        ('copyright', 'Gina Koul');

    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        username VARCHAR(50) UNIQUE
    );
    
    INSERT INTO users (username) VALUES 
    ('Brian'),
    ('Erika'),
    ('Emma'),
    ('Odin'),
    ('Peter');

    CREATE TABLE IF NOT EXISTS pages (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        slug TEXT NOT NULL UNIQUE,
        title TEXT NOT NULL,
        content TEXT,
        button VARCHAR(20),
        is_published BOOLEAN
    );

    INSERT INTO pages (slug, title, content, button, is_published) VALUES
        ('home', 'Messages', NULL, 'New Message', true),
        ('messages', 'Message', NULL, 'Go back', true),
        ('messages/new', 'Message', NULL, NULL, true),
        ('users/signup', 'Sign Up', NULL, NULL, true);

    CREATE TABLE IF NOT EXISTS navigation_items (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        label TEXT,
        page_id INTEGER NOT NULL REFERENCES pages(id),
        sort_order INTEGER,
        is_visible BOOLEAN
    );

    INSERT INTO navigation_items (label, page_id, sort_order, is_visible) VALUES
        ('Home', 1, 1, true),
        ('New Message', 3, 2, true),
        ('Sign Up', 4, 3, true); 

    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        user_id INTEGER NOT NULL REFERENCES users(id),
        content TEXT NOT NULL,
        added TIMESTAMP WITH TIME ZONE
    );

    INSERT INTO messages (user_id, content, added) VALUES
        (1, 'Hej!', '2026-11-26T08:11:57.007Z'),
        (2, 'Hej allihopa!', '2026-11-26T09:31:37.927Z'),
        (3, 'Hejsan', '2026-11-26T10:41:04.002Z'),
        (2, 'Hur mår ni?', '2026-11-26T11:06:43.284Z'),
        (4, 'Allt är bra! Hur är det med dig?', '2026-11-26T11:37:03.311Z'),
        (2, 'Bara bra.', '2026-11-26T12:02:33.472Z');

    CREATE TABLE IF NOT EXISTS forms (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        name VARCHAR(50) NOT NULL UNIQUE,
        title TEXT,
        submit VARCHAR(20)
    );

    INSERT INTO forms (name, title, submit) VALUES 
        ('newMessage', 'New Message', 'Add message'),
        ('signup', 'Sign Up', 'Submit'),
        ('editMessage', 'Edit Message', 'Save'),
        ('deleteMessage', 'Delete Message', 'Delete');

    CREATE TABLE IF NOT EXISTS field_types (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        type TEXT NOT NULL UNIQUE,
        html_element TEXT NOT NULL
    );

    INSERT INTO field_types (type, html_element) VALUES 
        ('checkbox','input'),
        ('color','input'),
        ('date','input'),
        ('datetime-local','input'),
        ('email','input'),
        ('file','input'),
        ('hidden','input'),
        ('image','input'),
        ('month','input'),
        ('number','input'),
        ('password','input'),
        ('radio','input'),
        ('range', 'input'),
        ('reset','input'),
        ('search','input'),
        ('submit','input'),
        ('tel','input'),
        ('text', 'input'),
        ('textarea','textarea'),
        ('time','input'),
        ('week','input'),
        ('select','select'),
        ('datalist','datalist');

    CREATE TABLE IF NOT EXISTS fields (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        label VARCHAR(255),
        field_type_id INTEGER NOT NULL REFERENCES field_types(id),
        name TEXT NOT NULL UNIQUE,
        placeholder TEXT,
        required BOOLEAN
    );

    INSERT INTO fields (label, field_type_id, name, placeholder, required) VALUES
        ('Username', 18, 'username', 'Isabella', true),
        ('Message', 19, 'content', 'Hi there!', true);

    CREATE TABLE IF NOT EXISTS form_fields (
        form_id INTEGER NOT NULL REFERENCES forms(id), 
        field_id INTEGER NOT NULL REFERENCES fields(id),
        sort_order INTEGER,
        PRIMARY KEY (form_id, field_id),
        UNIQUE (form_id, sort_order)
    );

    INSERT INTO form_fields (form_id, field_id, sort_order) VALUES 
        (1, 1, 1), 
        (1, 2, 2),
        (2, 1, 1),
        (3, 2, 1);

    CREATE TABLE IF NOT EXISTS notifications (
        id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
        type VARCHAR(25),
        status VARCHAR(25),
        action VARCHAR(25),
        message TEXT,
        UNIQUE (type, status, action)
    );

    INSERT INTO notifications (type, status, action, message) VALUES
        ('user', 'success', 'added', 'New user created'),
        ('message', 'success', 'added', 'Message created successfully'),
        ('message', 'success', 'updated', 'Message successfully edited'),
        ('message', 'success', 'deleted', 'Message deleted successfully'),
        ('user', 'error', 'added', 'User creation failed'),
        ('message', 'error', 'added', 'Message creation failed'),
        ('message', 'error', 'updated', 'Message edit failed'),
        ('message', 'error', 'deleted', 'Message deletion failed');
`;

async function main() {
  console.log("seeding...");

  const client = new Client({
    connectionString: `postgresql://${process.env.DATABASE_USER}:${process.env.DATABASE_PASSWORD}@${process.env.DATABASE_HOST}:${process.env.DATABASE_PORT}/${process.env.DATABASE_NAME}`,
  });
  client.on("error", (err) => {
    console.error(
      "Something went wrong",
      err.position,
      err.code,
      err.message,
      err.err.stack,
    );
  });

  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
