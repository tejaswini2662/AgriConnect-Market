# AgriConnect Market 🚜

A premium, modern MERN stack marketplace connecting farmers directly with buyers.

## Features

- **Authentication:** Secure login/register for Farmers and Buyers (JWT).
- **Marketplace:** Browse fresh produce with search and filters.
- **Farmer Dashboard:** Add, edit, and delete product listings.
- **Product Details:** View detailed information and contact farmers.
- **Modern UI:** Built with React, Tailwind CSS, Framer Motion, and Lucide Icons.

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

### Installation

1.  **Navigate to the project folder:**
    ```bash
    cd AgriConnect-Market
    ```

2.  **Install dependencies for both server and client:**
    ```bash
    cd server && npm install
    cd ../client && npm install
    ```

3.  **Start the Application:**

    Open two terminals.

    **Terminal 1 (Backend):**
    ```bash
    cd server
    npm start
    ```
    (Runs on http://localhost:5000)

    **Terminal 2 (Frontend):**
    ```bash
    cd client
    npm run dev
    ```
    (Runs on http://localhost:5173)

4.  **Open in Browser:**
    Go to `http://localhost:5173`

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, Framer Motion, Axios
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT
- **Design:** Minimalist, clean, nature-inspired palette.

## Default Data

- **Register as Farmer:** Create an account, select "Farmer" role.
- **Register as Buyer:** Create an account, select "Buyer" role.

Enjoy!
