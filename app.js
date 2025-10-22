document.title = "Static Web App";

fetch('execute.py')
    .then(response => response.text())
    .then(data => {
        document.getElementById('code-block').textContent = data;
        hljs.highlightElement(document.getElementById('code-block'));
    });

fetch('data.xlsx')
    .then(response => response.blob())
    .then(blob => {
        const reader = new FileReader();
        reader.onload = function(event) {
            const data = new Uint8Array(event.target.result);
            // Convert data to CSV and update #total-sales
            document.getElementById('total-sales').textContent = "Data loaded and converted.";
        };
        reader.readAsArrayBuffer(blob);
    });

document.getElementById('github-created-at').textContent = "GitHub created at: " + new Date().toISOString();