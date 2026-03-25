# ProcureWatch

A comprehensive web application for managing procurement processes, tenders, vendor information, and complaint tracking. Built with React, TypeScript, Vite, and Firebase.

## Features

- **Dashboard**: View key procurement metrics and activity
- **Tender Management**: Create, view, and manage procurement tenders
- **Vendor Management**: Maintain a database of vendors and their information
- **Complaint Tracking**: Report and track procurement-related complaints
- **Admin Panel**: Manage complaints and monitor system activity

## Tech Stack

- **Frontend**: React + TypeScript
- **Build Tool**: Vite
- **Styling**: CSS
- **Backend/Database**: Firebase
- **Server**: Node.js (TypeScript)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file and configure your Firebase credentials:
   ```
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

### Running the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── pages/          # Page components
│   ├── Dashboard.tsx
│   ├── Tenders.tsx
│   ├── TenderDetails.tsx
│   ├── Vendors.tsx
│   ├── ReportComplaint.tsx
│   └── AdminComplaints.tsx
├── App.tsx         # Main app component
├── firebase.ts     # Firebase configuration
├── types.ts        # TypeScript type definitions
└── lib/
    └── utils.ts    # Utility functions
```

## License

This project is proprietary and confidential.
