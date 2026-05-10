import fs from 'fs';
import yaml from 'yaml';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function generateHTML() {
  try {
    // Read index.yaml
    const yamlPath = path.join(__dirname, 'index.yaml');
    const yamlContent = fs.readFileSync(yamlPath, 'utf8');
    const yamlData = yaml.parse(yamlContent);


    console.log('Parsed YAML data:', yamlData);

    const { categories } = yamlData;

    // Generate HTML
    let html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Keyboard Shortcuts</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 1000px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f5f5f5;
    }
    h1 {
      color: #333;
      border-bottom: 2px solid #007bff;
      padding-bottom: 10px;
    }
    .category {
      background-color: white;
      margin: 20px 0;
      padding: 15px;
      border-radius: 5px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .category h2 {
      color: #007bff;
      margin-top: 0;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th, td {
      padding: 10px;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }
    th {
      background-color: #f8f9fa;
      font-weight: bold;
      color: #333;
    }
    code {
      background-color: #f4f4f4;
      padding: 2px 6px;
      border-radius: 3px;
      font-family: monospace;
    }
    kbd {
      background-color: #eeeeee;
      border-radius: 3px;
      border: 1px solid #b4b4b4;
      box-shadow:
        0 1px 1px rgb(0 0 0 / 0.2),
        0 2px 0 0 rgb(255 255 255 / 0.7) inset;
      color: #333333;
      display: inline-block;
      font-size: 2em;
      font-weight: bold;
      line-height: 1;
      padding: 2px 4px;
      white-space: nowrap;
    }
  </style>
</head>
<body>
  <h1>Keyboard Shortcuts</h1>
`;

    // Process shortcuts by category
    for (const category of categories) {
      const { name, items } = category;
      html += `  <div class="category">
    <h2>${name}</h2>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Keys</th>
        </tr>
      </thead>
      <tbody>
`;

      for (const item of items) {
        html += `        <tr>
          <td>${item.name}</td>
          <td>${item.keys.split('+').map(key => key.trim().split('/').map(subKey => `<kbd>${subKey}</kbd>`).join(' / ')).join(' + ')}</td>
        </tr>
`;
      }

      html += `      </tbody>
    </table>
  </div>
`;
    }

    html += `</body>
</html>`;

    // Write HTML file
    const outputPath = path.join(__dirname, 'index.html');
    fs.writeFileSync(outputPath, html);
    console.log(`HTML generated successfully: ${outputPath}`);
  } catch (error) {
    console.error('Error generating HTML:', error);
    process.exit(1);
  }
}

generateHTML();
