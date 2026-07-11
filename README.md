# 📊 FinTrack — Personal Finance Dashboard

> A modern financial dashboard for tracking income, expenses, budgets, and financial activity through a clean visual interface.

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=for-the-badge&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
</p>

---

## 📌 Overview

**FinTrack** is a personal finance dashboard designed to present financial information through a structured and user-friendly interface.

The project focuses on transforming financial data into understandable summaries and visual insights, helping users review income, expenses, budgets, and recent financial activity.

---

## ✨ Features

| Feature | Description |
|---|---|
| 💰 **Financial Overview** | View key financial metrics in a unified dashboard |
| 📈 **Income Tracking** | Monitor income and financial inflows |
| 💸 **Expense Monitoring** | Review expenses and spending activity |
| 🎯 **Budget Overview** | Track budget usage and financial limits |
| 📊 **Visual Insights** | Present financial information using dashboard visualizations |
| 🧾 **Recent Activity** | Review recent financial transactions |
| 📱 **Responsive UI** | Dashboard interface designed for multiple screen sizes |

---

## 🔄 Dashboard Workflow

```mermaid
flowchart LR

    USER[👤 User] --> DASH[📊 FinTrack Dashboard]

    DASH --> INCOME[💰 Income Data]
    DASH --> EXPENSE[💸 Expense Data]
    DASH --> BUDGET[🎯 Budget Data]
    DASH --> ACTIVITY[🧾 Financial Activity]

    INCOME --> SUMMARY[📈 Financial Summary]
    EXPENSE --> SUMMARY
    BUDGET --> SUMMARY
    ACTIVITY --> SUMMARY

    SUMMARY --> INSIGHTS[📊 Visual Insights]
    INSIGHTS --> DECISION[💡 Financial Overview]
```

---

## 🏗️ Application Architecture

```mermaid
flowchart TB

    USER([👤 User])

    REACT[⚛️ React Application]

    subgraph UI["Dashboard Interface"]
        CARDS[📋 Summary Cards]
        CHARTS[📊 Data Visualizations]
        BUDGET[🎯 Budget Overview]
        TRANSACTIONS[🧾 Transaction Activity]
    end

    DATA[📦 Financial Data Layer]

    USER --> REACT
    REACT --> UI

    CARDS --> DATA
    CHARTS --> DATA
    BUDGET --> DATA
    TRANSACTIONS --> DATA
```

---

## ⚡ Tech Stack

| Category | Technology |
|---|---|
| **Frontend** | React |
| **Build Tool** | Vite |
| **Language** | JavaScript |
| **Styling** | CSS |
| **Package Management** | npm |

---

## 📁 Project Structure

```text
fintrack-dashboard/
├── public/                  # Static Assets
├── src/
│   ├── assets/             # Images & Assets
│   ├── components/         # Reusable UI Components
│   ├── App.jsx             # Main Application
│   ├── App.css             # Application Styling
│   ├── index.css           # Global Styles
│   └── main.jsx            # React Entry Point
│
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm

### Clone the Repository

```bash
git clone https://github.com/Mayank2014l/fintrack-dashboard.git

cd fintrack-dashboard
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## 🎯 Project Goals

FinTrack was built to explore:

- Financial dashboard design
- Data-focused user interfaces
- React component architecture
- Financial data visualization
- Responsive dashboard development
- Structured presentation of business metrics

---

## 🔮 Future Improvements

- 🔐 User authentication
- 🗄️ Persistent financial data storage
- 📥 CSV transaction import
- 📊 Advanced spending analytics
- 🎯 Dynamic budget management
- 📈 Monthly financial trend analysis
- 📤 Financial report export

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  Built with ❤️ by <b>Mayank Pradhan</b>
</p>
