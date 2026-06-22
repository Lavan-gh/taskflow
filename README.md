# FlowForge AI ⚡️

FlowForge AI is a next-generation productivity dashboard that combines smart task management with generative intelligence.

## Features

- **AI Subtask Generator**: Instantly break down complex goals into actionable steps with time estimates.
- **Intelligent Insights**: Personalized productivity strategies based on your workflow.
- **Kanban Board**: Visualize and manage your tasks across different stages.
- **Smart Analytics**: Track your completion rates and performance score history.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS & Shadcn UI
- **AI Engine**: Genkit with Google Gemini
- **Backend**: Firebase (Auth & Firestore)

## Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Lavan-gh/taskflow.git
   cd taskflow
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file and add your `GOOGLE_GENAI_API_KEY`.

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Configure Firebase**:
   Update `src/firebase/config.ts` with your Firebase project settings.
