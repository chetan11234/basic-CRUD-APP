import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

const db = new pg.Client({
  user: "addEnvLater",
  host: "addEnvLater",
  password: "addEnvLater",
  port: portNo,
  database: "addEnvLater"
});

db.connect();
async function getListItems() {
  const result = await db.query("SELECT * FROM items ORDER BY id");
  console.log(result);
  return result.rows;

}
let items = [];

app.get("/", async (req, res) => {
  items = await getListItems();
  console.log(items);
  res.render("index.ejs", {
    listTitle: "Today",
    listItems: items,
  });
});

app.post("/add", async (req, res) => {
  const item = req.body.newItem;
  await db.query("INSERT INTO items (title) VALUES ($1)", [item]);
  res.redirect("/");
});

app.post("/edit", async (req, res) => {
  const itemToUpdate = req.body.updatedItemId;
  const itemTitle = req.body.updatedItemTitle;
  try {
    await db.query("UPDATE items SET title = $1 WHERE id = $2", [itemTitle, itemToUpdate]);
    res.redirect("/");
  } catch (error) {
    console.log(error);
  }
});

app.post("/delete", async (req, res) => {
  const itemToDelete = req.body.deleteItemId;
  try {
    await db.query("DELETE FROM items WHERE id = $1", [itemToDelete]);
    res.redirect("/");
  } catch (error) {
    console.log(error);
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
