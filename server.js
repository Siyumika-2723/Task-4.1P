const express = require("express");
const bodyParser = require("body-parser");
const https = require("https");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get('/', (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.post('/', (req, res) => {
  const email = req.body.email;

  const data = {
    members: [
      {
        email_address: email,
        status: "subscribed",
        merge_fields: {
          FNAME: "",
          LNAME: ""
        }
      }
    ]
  };

  const jsonData = JSON.stringify(data);

  const url = "https://us16.api.mailchimp.com/3.0/lists/1718ead4f2";
  const options = {
    method: "POST",
    auth: "kavi:e5ff9f1cd973d6618234f471db0d4fa1-us16"
  };

  const request = https.request(url, options, (response) => {

    console.log("Status Code:", response.statusCode);

    response.on("data", (data) => {
    console.log("Mailchimp Response:", JSON.parse(data.toString()));
    });

    if (response.statusCode === 200) {
      res.status(200).send("Success");
    } else {
      res.status(500).send("Failed");
    }

    
  });

  request.write(jsonData);
  request.end();

  console.log(email);
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});




