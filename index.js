import inquirer from 'inquirer';
import qr from "qr-image";
import fs from "fs";

inquirer
  .prompt([
    {
        type : "input",
        name : "url",
        message : "Enter the link you want to generate the QR code:"
    },
    {
        type : "input",
        name : "filename",
        message : "Enter file name : "
    }
  ])
  .then((answers) => {
    var qr_png = qr.image(answers.url, { type: 'png' });
    qr_png.pipe(fs.createWriteStream(`${answers.filename}.png`));
    fs.appendFile("URL.txt", answers.url + "\n", (err) => {
        if (err) throw err;
        console.log("Data is saved in the file!");
    });
  })
  .catch((error) => {
    console.log(error);
  });


 
