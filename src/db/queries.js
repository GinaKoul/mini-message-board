const pool = require("./pool");

async function getPage(pageSlug) {
  const { rows } = await pool.query(
    "SELECT pages.id, pages.title, pages.button FROM pages WHERE pages.slug = $1 AND pages.is_published = true",
    [pageSlug],
  );

  return rows[0];
}

async function getNavigation() {
  const { rows } = await pool.query(
    "SELECT nv.label, pages.slug FROM navigation_items nv JOIN pages ON nv.page_id = pages.id WHERE nv.is_visible = true ORDER BY nv.sort_order ASC",
  );
  return rows;
}

async function getForm(formName) {
  const { rows } = await pool.query(
    "SELECT * FROM forms WHERE forms.name = $1",
    [formName],
  );
  return rows[0];
}

async function getFormFields(formId) {
  const { rows } = await pool.query(
    "SELECT fi.label, ft.html_element AS element, ft.type, fi.name, fi.placeholder, fi.required FROM form_fields ff JOIN fields fi ON ff.field_id=fi.id JOIN field_types ft ON fi.field_type_id=ft.id WHERE ff.form_id=$1 ORDER BY ff.sort_order ASC",
    [formId],
  );
  return rows;
}

module.exports = {
  getPage,
  getNavigation,
  getForm,
  getFormFields,
};
