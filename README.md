
# MATH461 Interactive ML Research Studio

An interactive educational Machine Learning research platform for the MATH461 course at CASPAM, Bahauddin Zakariya University, Multan.

## Student Information

- **Student:** Kaifa Shareef
- **Roll Number:** BSM_23_26
- **Course:** Machine Learning (MATH461)
- **Semester:** BS Mathematics, Semester VII
- **Instructor:** Prof. Dr. Imran Javaid
- **Department:** Centre for Advanced Study in Pure and Applied Mathematics (CASPAM)
- **University:** Bahauddin Zakariya University, Multan

## Project Structure

```text
MATH461_Interactive_ML_Research_Studio/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
└── js/
    ├── data.js
    ├── visualizations.js
    ├── simulations.js
    └── app.js
```

## Features

### Course coverage
- All 19 revised MATH461 topics.
- Mathematical foundations.
- Supervised and unsupervised learning.
- Face detection pipeline overview.

### Interactive learning environment
- Searchable course curriculum.
- Interactive 2D plots.
- Rotatable and zoomable 3D Plotly plots.
- Step-by-step algorithm learning sequences.
- Adjustable simulation parameters.
- What-if scenario controls.
- Model comparison demonstration.

### Digital tools
- Min-max normalization.
- Z-score standardization.
- Train/test split planner.
- House-price estimation demonstration.
- Student-score estimation demonstration.
- Classification threshold explorer.
- Confusion-matrix metrics.
- Customer segmentation demonstration.

### Learning resources
- Three documented public datasets.
- Ten Python / Scikit-learn examples.
- Thirty assessment questions.
- Iris classification project starter.
- References and AI-use declaration.

## Run locally

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern browser.
4. Keep the `css` and `js` folders in their original locations.
5. Internet access is needed for Google Fonts, Plotly and Chart.js CDN files.

No Node.js installation or build process is required for this static version.

## GitHub Pages Deployment

1. Open your existing GitHub repository.
2. Do not create another repository.
3. Upload or replace `index.html` and `README.md` in the repository root.
4. Create a folder named `css` and upload `style.css`.
5. Create a folder named `js` and upload all four JavaScript files.
6. Check that the filenames and capitalization match the HTML script references.
7. Open **Settings → Pages**.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Select branch `main` and folder `/(root)`.
10. Click **Save**.
11. Wait for GitHub Pages to publish.
12. Open the published website and test every navigation item and control.

Existing project URL:
https://kaifashareef786.github.io/MATH461_Interactive_ML_Research_Studio/

## Important Technical Notes

- This is a static browser-based educational application.
- Browser calculations run locally in JavaScript.
- Assessment progress is not stored in an institutional database.
- Synthetic data is used for several educational visualizations.
- Some artifact predictors use explicitly illustrative formulas, not trained production models.
- The model comparison values are demonstration values and must be replaced by results from reproducible experiments before academic reporting.
- The 3D plots are educational feature-space demonstrations.
- The animation section currently presents step-by-step algorithm explanations; it is not a full graphical animation engine.
- The website does not include server-side authentication or a hosted Python backend.

## Academic Integrity and AI-use Declaration

AI assistance may have been used for drafting, coding and debugging. The student must independently verify mathematical explanations, test calculations, understand the implementation, document original contributions and disclose AI assistance according to university requirements.

## Dataset Sources

- Iris: https://scikit-learn.org/stable/datasets/toy_dataset.html#iris-plants-dataset
- Wine: https://scikit-learn.org/stable/datasets/toy_dataset.html#wine-recognition-dataset
- Breast Cancer Wisconsin: https://scikit-learn.org/stable/datasets/toy_dataset.html#breast-cancer-dataset
- UCI Repository: https://archive.ics.uci.edu/

## Main Libraries

- HTML5
- CSS3
- Vanilla JavaScript
- Plotly.js
- Chart.js
- Google Fonts
