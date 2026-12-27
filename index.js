/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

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


 
