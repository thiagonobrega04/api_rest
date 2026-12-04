import app from "./app.js";

const port = process.env.PORT || process.env.APP_PORT || 3001;
app.listen(port);
