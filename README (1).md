# AHU Condition Assessment Tool

A comprehensive web-based application for conducting Air Handling Unit (AHU) condition assessments. Built for facilities maintenance professionals to perform detailed inspections with photo documentation and structured reporting.

## Features

- ✅ **Comprehensive Assessment Sections**
  - Air Filters
  - Heat Exchange Coils
  - Supply/Extract Fans
  - Drive Belts
  - Dampers
  - Controls & BMS
  - AHU Cabinet
  - Drainage & Condensate
  - Electrical Connections

- 📸 **Photo Documentation**
  - Upload multiple photos per section
  - Visual evidence for each inspection point
  - Photos included in generated reports

- 📝 **Detailed Comments**
  - Text fields for observations on each section
  - Structured sub-checks for consistent assessments
  - Overall recommendations section

- 💾 **Auto-Save & Export**
  - Automatic local storage backup
  - Export data as JSON
  - Generate printable PDF reports

- 📱 **Mobile-Friendly**
  - Responsive design for tablets and phones
  - Works offline after initial load
  - Perfect for on-site inspections

## Installation

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ahu-condition-assessment.git
cd ahu-condition-assessment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Building for Production

Build the app for production:
```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy.

## Deploying to GitHub Pages

### Method 1: Using gh-pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to your package.json scripts:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Update vite.config.js base path:
```javascript
base: '/ahu-condition-assessment/', // Replace with your repo name
```

4. Deploy:
```bash
npm run deploy
```

### Method 2: GitHub Actions (Automated)

1. Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

2. Enable GitHub Pages in repository settings:
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages / root

### Method 3: Manual Deployment

1. Build the project:
```bash
npm run build
```

2. Push the `dist` folder to the `gh-pages` branch:
```bash
git subtree push --prefix dist origin gh-pages
```

## Usage Guide

### Starting an Assessment

1. **Enter Project Information**
   - Site name
   - AHU reference number
   - Location
   - Inspector name
   - Date

2. **Conduct Inspection**
   - Rate each section (Good/Fair/Poor/N/A)
   - Fill in inspection details for each component
   - Add detailed comments and observations
   - Upload photos showing conditions

3. **Save Your Work**
   - Click "Save Progress" to store in browser
   - Data persists between sessions
   - Auto-saved to local storage

4. **Generate Report**
   - Click "Generate Report" for printable version
   - Includes all photos and comments
   - Professional formatted output

5. **Export Data**
   - Click "Export Data" to download JSON
   - Share with colleagues or archive
   - Import later if needed

## Data Storage

- All data is stored locally in your browser's local storage
- No server or database required
- Photos are stored as base64 encoded strings
- Data persists until manually cleared
- Works completely offline

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Adding New Sections

Edit `src/AHUAssessmentApp.jsx` and add to the `sections` state:

```javascript
{
  id: 'new_section',
  name: 'New Section Name',
  rating: '',
  comments: '',
  photos: [],
  subchecks: [
    { id: 'check1', label: 'Check Item 1', value: '' },
    { id: 'check2', label: 'Check Item 2', value: '' },
  ]
}
```

### Modifying Report Format

The report generation is in the `generateReport()` function. Customize the HTML template to match your company branding.

## Troubleshooting

### Photos Not Uploading
- Check file size (keep under 5MB per photo)
- Ensure browser allows camera/file access
- Try a different image format (JPG, PNG)

### Data Lost After Closing
- Check if browser is in private/incognito mode
- Ensure cookies and local storage are enabled
- Try the "Save Progress" button explicitly

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this for your commercial projects.

## Support

For issues, questions, or feature requests, please open an issue on GitHub.

## Roadmap

- [ ] PDF export functionality
- [ ] Import from JSON
- [ ] Multiple AHU comparison reports
- [ ] Cloud sync option
- [ ] Offline PWA support
- [ ] QR code generation for AHU tags

---

**Built for HVAC Professionals** | Avon Technical Ltd
