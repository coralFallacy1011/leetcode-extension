# Setup Guide - LeetCode AI Assistant

## ✅ Step 1: Extension is Loaded
Your Chrome extension should now be loaded successfully!

## 🔧 Step 2: Set Up Backend Server

### 2.1 Install Dependencies
Open a terminal in the `backend` folder and run:
```bash
cd backend
npm install
```

### 2.2 Get Groq API Key
1. Go to [Groq Console](https://console.groq.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the API key

### 2.3 Create .env File
Run the setup script with your API key:
```bash
cd backend
node create-env.js your_groq_api_key_here
```

Or manually create a `.env` file in the `backend` folder:
```
GROQ_API_KEY=your_actual_api_key_here
PORT=3000
```

### 2.4 Start the Backend Server
```bash
npm start
```

You should see:
```
🚀 LeetCode AI Assistant backend running on http://localhost:3000
📝 Make sure to set GROQ_API_KEY in your .env file
```

## 🚀 Step 3: Test the Extension

1. **Open a LeetCode problem** (e.g., https://leetcode.com/problems/two-sum/)

2. **Look for the floating AI button** in the bottom-right corner of the page

3. **Click the AI button** to open the assistant panel

4. **Try the features**:
   - **Hint**: Get AI-powered hints for the problem
   - **Explain**: Get detailed solution explanations
   - **Optimize**: Optimize your code

## 🐛 Troubleshooting

### Extension shows "Backend not connected"
- Make sure the backend server is running on `http://localhost:3000`
- Check the browser console (F12) for errors
- Verify your `.env` file has the correct API key

### API errors
- Verify your Groq API key is correct
- Check that the backend server is running
- Look at the backend terminal for error messages

### Extension button not appearing
- Make sure you're on a LeetCode problem page
- Refresh the page
- Check browser console (F12) for errors

## 📝 Quick Start Commands

```bash
# Terminal 1: Start backend
cd backend
npm install  # Only needed first time
npm start

# Terminal 2: (Optional) For development with auto-reload
cd backend
npm run dev
```

## 🎯 Next Steps

Once everything is set up:
1. Navigate to any LeetCode problem
2. Click the AI assistant button
3. Start getting AI-powered help with your coding!

