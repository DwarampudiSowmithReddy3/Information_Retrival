# Information Retrieval System

A beautiful web-based application that implements a passage-based retrieval system for searching through long text documents.

## Quick Start

**1. Install Dependencies**
```bash
scripts\INSTALL_DEPENDENCIES.bat
```

**2. Start the Application**
```bash
scripts\START_APP.bat
```

## Access Application

Open your browser and navigate to:
- **URL**: [http://localhost:5000](http://localhost:5000)

## Documentation

See the `docs\` folder for complete documentation.
- `docs\QUICK_START.md`: Detailed setup instructions.
- `docs\TROUBLESHOOTING.md`: Common issues and solutions.

## Project Structure

```text
information-retrieval/
├── app.py                     # FastAPI/Flask backend
├── requirements.txt           # Python dependencies
├── test_app.py                # App testing script
├── docs/                      # Documentation
│   ├── QUICK_START.md
│   └── TROUBLESHOOTING.md
├── samples/                   # Sample files
│   └── sample_document.txt
├── scripts/                   # Startup scripts
│   ├── INSTALL_DEPENDENCIES.bat
│   └── START_APP.bat
├── static/                    # Frontend static assets (CSS, JS)
└── templates/                 # Frontend HTML templates
```

## Tech Stack

- **Backend**: Flask + Python
- **Frontend**: HTML5 + CSS3 + Vanilla JavaScript
- **Processing**: In-memory text chunking and pattern matching
