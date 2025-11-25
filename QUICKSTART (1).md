# Quick Start Guide - AHU Assessment App

## Getting Started in 5 Minutes

### Step 1: Upload to GitHub

1. Create a new repository on GitHub (e.g., `ahu-assessment-tool`)
2. Extract all files from the project archive
3. Initialize git and push:

```bash
cd ahu-condition-assessment
git init
git add .
git commit -m "Initial commit: AHU Assessment Tool"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

### Step 2: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Build and deployment":
   - Source: **GitHub Actions**
4. Wait 2-3 minutes for the deployment to complete
5. Your app will be live at: `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`

### Step 3: Run Locally (Optional)

To test or develop locally:

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## First Time Using the App

1. **Enter Site Details**
   - Fill in site name, AHU reference, location, etc.

2. **Conduct Your Assessment**
   - Rate each section (Good/Fair/Poor/N/A)
   - Add comments and observations
   - Upload photos by clicking "Add Photos"

3. **Save Your Work**
   - Click "Save Progress" (auto-saves to browser)
   - Data persists even if you close the browser

4. **Generate Report**
   - Click "Generate Report" for a printable version
   - Click "Export Data" to download as JSON

## Tips

- **Mobile Use**: Works great on tablets and phones
- **Offline**: Works offline after first load
- **Photos**: Take photos directly with device camera
- **Data**: All stored locally in your browser
- **Backup**: Use "Export Data" to backup assessments

## Troubleshooting

**Cannot see photos after refresh?**
- Data is browser-specific. Use "Export Data" to backup

**Want to customize?**
- Edit `src/AHUAssessmentApp.jsx`
- Modify sections, add your company logo, etc.

**Need help?**
- Check the full README.md for detailed instructions
- Open an issue on GitHub

---

**You're ready to go!** 🎉

Your AHU assessment tool is ready for field use.
