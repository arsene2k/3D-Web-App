# 3D Web Application – Three.js & Blender

This project is a 3D Web Application developed as part of a university assignment at the University of Sussex.

The application showcases multiple interactive 3D models created and animated in Blender, then rendered in the browser using Three.js. The project focuses on the full 3D pipeline: modelling, texturing, animation, export, and real-time interaction on the web.

## How to Run the Project Locally

1. Clone or download this repository.
2. Open a terminal inside the project folder.

### Windows
Hold **Shift + Right Click** inside the folder and select  
**“Open PowerShell window here”** or **“Open Terminal here”**.

### macOS
Open Terminal, type `cd ` (with a space), then drag the project folder into the terminal and press Enter.

3. Run the following command:

python -m http.server 8000


4. Open your browser and go to:

http://localhost:8000


## Navigating the Website

- **Home (index.html)**  
  Main gallery and 3D viewer.

- **Models Dropdown**  
  Select between Football, Sour Gummy Bear, Dancer, and Basketball.

- **Canvas Area**  
  Displays the selected 3D model.

- **Interactive Controls**
  - Play animation  
  - Reset animation  
  - Toggle wireframe  
  - Change model colour  
  - Toggle lighting / sound (where applicable)

- **About Pages**  
  Detailed explanation of inspiration, Blender workflow, design decisions, and technical challenges for each model.

- **Submission Page**  
  Project overview and testing instructions.

## Features to Test

- Dynamic model loading
- GSAP animations triggered by button clicks
- Reset functionality restoring original state
- Wireframe mode
- Lighting changes
- Colour cycling
- Audio synced with animations (where included)

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Three.js
- GSAP
- Blender

