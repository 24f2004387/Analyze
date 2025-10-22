# Static Web App

## Summary
This repository contains a static web application that processes data from an Excel file and generates a JSON output. The application is built using Python 3.11+ and utilizes Pandas 2.3 for data manipulation. The results are published via GitHub Pages.

## Setup (Local)
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/static-web-app.git
   cd static-web-app
   ```
2. Ensure you have Python 3.11+ and Pandas 2.3 installed:
   ```bash
   pip install pandas==2.3
   ```
3. Run the application:
   ```bash
   python execute.py
   ```

## Usage
After setting up, execute the script to process the data:
```bash
python execute.py
```
This will generate a `result.json` file containing the processed data.

## Code Explanation
- **execute.py**: This script reads data from `data.csv`, processes it, and outputs the results in JSON format. Ensure that the script is free of errors and does not contain the typo "revenew".
- **data.csv**: Converted from `data.xlsx`, this file serves as the input for the script.
- **.github/workflows/ci.yml**: This GitHub Actions workflow runs code quality checks and executes the script, ensuring that the output is published on GitHub Pages.

## Deployment (GitHub Pages)
1. The output `result.json` is automatically generated during the CI process and published to GitHub Pages.
2. Ensure GitHub Pages is enabled in the repository settings to view the published results.

## License (MIT)
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.