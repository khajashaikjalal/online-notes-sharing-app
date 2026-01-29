# NoteShare - Online Notes Sharing App 🚀

NoteShare is a full-stack, responsive web application designed for students and educators to create, manage, and share academic notes. Built with **Next.js**, **TypeScript**, and **Firebase**, it offers a seamless experience with real-time updates and secure sharing capabilities.

## ✨ Features

- **Full CRUD Support**: Create, read, update, and delete your personal notes.
- **Secure Authentication**: Supports Email/Password and Google Sign-In via Firebase Auth.
- **Real-time Dashboard**: Instantly view and manage your notes with high-speed query execution.
- **Granular Sharing**: Toggle notes between "Public" and "Private".
- **Dynamic Public Links**: Share your notes with anyone using unique shareable URLs.
- **Mobile First Design**: Fully responsive UI for studying on the go.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Backend**: [Firebase](https://firebase.google.com/) (Firestore & Authentication)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Styling**: Vanilla CSS (CSS Modules)

## 🚀 Getting Started

### Prerequisites

- Node.js installed on your machine
- A Firebase project sets up with Firestore and Authentication enabled

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/online-notes-sharing-app.git
   cd online-notes-sharing-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env.local` file in the root directory and add your Firebase configuration:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** to see the app!

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
Built with ❤️ by **Shaik Jalal Khaja Mohiddin**

