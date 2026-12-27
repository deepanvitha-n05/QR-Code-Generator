# QR Code Generator

A simple command-line QR Code Generator built using Node.js. It allows users to enter a URL and generate a QR code image for that URL.

## Features

- Accepts URL input from the user.
- Generates QR codes in PNG format.
- Allows users to specify the output filename.
- Saves entered URLs in a text file.

## Technologies Used

- Node.js
- Inquirer
- QR Image
- File System (fs)

## Installation

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd QR-Code-Generator
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

## Usage

Run the application:

```bash
node index.js
```

1. Enter the URL you want to convert into a QR code.
2. Enter the desired filename.
3. Your QR code will be generated as a PNG image.

## Project Structure

```text
QR-Code-Generator/
│
├── index.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
└── assets/
```

## Learning Outcomes

- Working with Node.js modules.
- Handling command-line user input.
- Generating QR codes using npm packages.
- Working with file streams and the File System module.