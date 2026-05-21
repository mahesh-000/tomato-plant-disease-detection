# TomatoDoc — Tomato Disease Detection 🍅

AI-powered tomato leaf disease detection web application using deep learning (EfficientNetB0) with a Flask backend, modern dark-themed UI, and a rule-based chatbot assistant.

## Features

- **Deep Learning Model** — EfficientNetB0 transfer learning with fine-tuning (~98% accuracy)
- **10-Class Detection** — Bacterial Spot, Early Blight, Late Blight, Leaf Mold, Septoria Leaf Spot, Spider Mites, Target Spot, Yellow Leaf Curl Virus, Mosaic Virus, Healthy
- **Image Upload** — Drag & drop, file picker, and camera capture
- **Treatment Recommendations** — Chemical, organic, prevention, and farming practices
- **Scan History** — SQLite-backed history with search/filter
- **Chatbot Assistant** — Rule-based chatbot for disease queries and treatment advice
- **Responsive Design** — Modern dark glassmorphism theme, works on all devices

## Project Structure

```
MCA/
├── model/
│   ├── train_model.py         # CNN training script
│   ├── model.h5               # Trained model (after training)
│   └── class_mapping.json     # Class label mapping
├── app/
│   ├── app.py                 # Flask backend
│   ├── chatbot.py             # Rule-based chatbot
│   ├── treatments.py          # Disease → treatment mapping
│   └── __init__.py
├── templates/
│   ├── index.html             # Home page (upload/camera)
│   ├── result.html            # Prediction result
│   └── history.html           # Scan history
├── static/
│   ├── css/style.css          # Styles
│   ├── js/main.js             # Frontend logic
│   └── uploads/               # Uploaded images
├── requirements.txt
└── README.md
```

## Setup Instructions

### 1. Prerequisites

- Python 3.8+
- pip (Python package manager)
- NVIDIA GPU recommended for training (CPU works but is slow)

### 2. Install Dependencies

```bash
cd MCA
pip install -r requirements.txt
```

### 3. Train the Model

This downloads the dataset from Kaggle and trains the CNN model:

```bash
python model/train_model.py
```

**Note:** You need a Kaggle account and kagglehub authentication. The script will:
- Download the tomato leaf dataset (~1.5GB)
- Train with EfficientNetB0 transfer learning (up to 40 epochs)
- Fine-tune top layers (up to 10 more epochs)
- Save `model/model.h5` and evaluation plots

Training takes approximately:
- **GPU:** 15–30 minutes
- **CPU:** 2–4 hours

### 4. Run the Application

```bash
python app/app.py
```

Open your browser and navigate to: **http://localhost:5000**

## Usage Guide

### Scanning a Leaf
1. On the Home page, upload a tomato leaf image by:
   - Dragging and dropping onto the upload area
   - Clicking "Choose File" to browse
   - Using the camera button to capture a photo
2. Click **"Scan Leaf"** to analyze
3. View the diagnosis with confidence score and treatment details

### Viewing History
- Navigate to the **History** page to see all past scans
- Use the search bar to filter by disease name or treatment

### Using the Chatbot
- Click the **💬** button in the bottom-right corner
- Ask about diseases, treatments, prevention, or app usage
- Example: "How to treat early blight?" or "List all diseases"

## Technologies

| Component | Technology |
|-----------|-----------|
| Model | TensorFlow/Keras, EfficientNetB0 |
| Backend | Flask, SQLite |
| Frontend | HTML5, CSS3, JavaScript |
| Dataset | Kaggle (kaustubhb999/tomatoleaf) |

## License

This project is for educational purposes.
