# ⚖️ Caveat Management System

A production-oriented web application developed using **Python Flask, MySQL, HTML, CSS, and JavaScript** to manage Caveat registrations and searches efficiently. The system automates caveat number generation, validates user input, provides dynamic form functionality, and enables quick retrieval of caveat records.

---

# 📌 Project Overview

The Caveat Management System is designed to simplify the registration and verification of caveats maintained by courts.

The application provides:

- Automated Caveat Number Generation
- Automatic Current Year & Date Generation
- Dynamic District & Court Selection
- Barcode-based Advocate Name Retrieval
- Caveat Search based on Case Details
- WP Caveat Management
- Keyword-based Search inside WP Caveat Text
- User-friendly Interface
- Production-oriented Folder Structure

---

# ✨ Features

## 1. Caveat Entry Module

- Auto-generates Caveat Number
- Auto-generates Current Year
- Auto-generates Current Date
- Caveat Category Selection
- District Dropdown
- Dynamic Court Dropdown based on District
- Case Type Selection
- Barcode-based Advocate Name Auto Fetch
- Input Validation
- Save Caveat Details
- New Entry Button

---

## 2. Caveat Search Module

Search Caveats using:

- District
- Court Name
- Case Type
- Case Number
- Case Year

Displays

- Caveat Number
- Year
- Date
- District
- Court Name
- Case Details
- Caveator Name
- Barcode
- Advocate Name

Shows **"No Caveat Found"** if no matching record exists.

---

## 3. WP Caveat Entry Module

- Auto-generated Caveat Number
- Auto-generated Year
- Caveat Category
- Caveator Name
- District
- Large Text Area
- Save Button
- New Entry Button

---

## 4. WP Caveat Search Module

Search using any keyword present inside the Caveat Text.

The system returns all matching records in a structured table displaying:

- Caveat Number
- Year
- Caveat Category
- Caveator Name
- District
- Caveat Text

---

# 🛠 Technologies Used

## Backend

- Python
- Flask

## Frontend

- HTML5
- CSS3
- JavaScript

## Database

- MySQL

## Version Control

- Git
- GitHub

---

# 📂 Database Design

## Caveat Table

| Column |
|----------|
| caveat_no |
| year |
| caveat_date |
| caveat_category |
| district |
| court_name |
| case_type |
| case_no |
| case_year |
| barcode |
| caveator_name |

---

## Advocates Table

| Column |
|----------|
| barcode |
| adv_name |

---

## Courts Table

| Column |
|----------|
| district |
| court_name |

---

## WP Caveat Table

| Column |
|----------|
| caveat_no |
| year |
| caveat_category |
| caveator_name |
| district |
| caveat_text |

---

# 📋 Functional Requirements

## Caveat Entry

- Generate Caveat Number Automatically
- Generate Current Year Automatically
- Generate Current Date Automatically
- Select Caveat Category
- Select District
- Load Courts based on District
- Auto Fetch Advocate Name
- Save Caveat
- Validate Mandatory Fields
- New Entry Functionality

---

## Caveat Search

Search using

- District
- Court Name
- Case Type
- Case Number
- Case Year

Display matching Caveat Details.

---

## WP Caveat Entry

- Auto Caveat Number
- Auto Year
- Caveat Category
- Caveator Name
- District
- Caveat Text
- Save Record
- Validation
- New Entry

---

## WP Caveat Search

- Keyword Search
- Display Matching Records

---

# 💻 System Requirements

## Software

- Python 3.x
- MySQL Server
- Visual Studio Code
- Git
- GitHub

---

## Browser

- Google Chrome
- Microsoft Edge
- Mozilla Firefox

---

## Operating System

- Windows 10 / 11
- Linux
- macOS

---

# 📁 Project Structure

```
caveat/
│
├── static/
│   ├── styles.css
│   ├── caveat.js
│   ├── check.js
│   ├── wp_entry.js
│   ├── wp_check.js
│   └── logo.png
│
├── templates/
│   ├── base.html
│   ├── entry.html
│   ├── check.html
│   ├── wp_entry.html
│   └── wp_check.html
│
├── .env
├── .gitignore
├── app.py
├── config.py
├── requirements.txt
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/panthangisindhuja8/caveat-management-system.git
```

---

## Move into Project

```bash
cd caveat-management-system
```

---

## Create Virtual Environment

### Windows

```bash
python -m venv .venv
```

Activate

```bash
.venv\Scripts\activate
```

---

### Linux / macOS

```bash
python3 -m venv .venv
```

Activate

```bash
source .venv/bin/activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

## Configure Environment Variables

Create a `.env` file in the project root.

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=caveat
SECRET_KEY=your_secret_key
```

---

## Run the Application

```bash
python app.py
```

Open your browser and visit

```
http://127.0.0.1:5000
```

---

# 📦 Python Dependencies

The project requires the following packages.

```
Flask
mysql-connector-python
python-dotenv
gunicorn
```

Generate requirements file

```bash
pip freeze > requirements.txt
```

---

# 🚀 Future Enhancements

- User Authentication
- Role-Based Access Control
- Admin Dashboard
- File Upload Support
- Export to Excel
- Export to PDF
- Audit Logs
- Email Notifications
- Pagination
- Advanced Search Filters
- Cloud Deployment
- Docker Support
- REST API Integration



# 👩‍💻 Author

**Sindhu Panthangi**

GitHub: https://github.com/panthangisindhuja8

---

# 📄 License

This project is developed for educational and demonstration purposes.
