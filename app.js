const express = require("express");
const app = express();

app.get("/", (req, res) => {
  console.log("Home page");
  res.send("Home page"); // Thêm dòng này để trình duyệt không bị quay vòng vòng
});

app.listen(3000, () => {
  console.log("Server dang chay cong 3000");
});
