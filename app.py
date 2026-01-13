"""
Chest X-ray Disease Detection System
Flask Web Application

This application provides a web interface for uploading chest X-ray images
and predicting potential diseases using machine learning (to be integrated).
"""

from flask import Flask, render_template, request, redirect, url_for, flash
from werkzeug.utils import secure_filename
import os
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'your-secret-key-change-in-production'  # Change this in production!

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
MAX_FILE_SIZE = 16 * 1024 * 1024  # 16MB

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE

# Ensure upload directory exists
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def allowed_file(filename):
    """Check if the uploaded file has an allowed extension."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


# TODO: Load trained ML model here
# Example:
# import tensorflow as tf
# model = tf.keras.models.load_model('path/to/model.h5')
# or
# from PIL import Image
# import numpy as np


def get_dummy_predictions():
    """
    Placeholder function that returns dummy predictions.
    
    TODO: Replace this with actual ML model inference
    TODO: Steps for integration:
    1. Load the trained model
    2. Preprocess the uploaded image (resize, normalize, etc.)
    3. Run model.predict(preprocessed_image)
    4. Post-process predictions to get disease labels and confidence scores
    """
    # Dummy predictions for demonstration
    predictions = [
        {'disease': 'Effusion', 'confidence': 82.5},
        {'disease': 'Infiltration', 'confidence': 67.3},
        {'disease': 'Atelectasis', 'confidence': 45.2},
    ]
    
    # Overall assessment
    overall_status = 'Abnormal'  # or 'Normal'
    
    return predictions, overall_status


@app.route('/')
def index():
    """Render the home page with the upload form."""
    return render_template('index.html')


@app.route('/predict', methods=['POST'])
def predict():
    """
    Handle X-ray image upload and prediction.
    
    This route:
    1. Validates user input and uploaded file
    2. Saves the uploaded image
    3. Runs prediction (currently using dummy data)
    4. Renders the results page
    """
    
    # Validate form data
    name = request.form.get('name', '').strip()
    age = request.form.get('age', '').strip()
    gender = request.form.get('gender', '').strip()
    
    if not all([name, age, gender]):
        flash('Please fill in all required fields.', 'error')
        return redirect(url_for('index'))
    
    # Validate age
    try:
        age = int(age)
        if age < 0 or age > 150:
            flash('Please enter a valid age.', 'error')
            return redirect(url_for('index'))
    except ValueError:
        flash('Please enter a valid age.', 'error')
        return redirect(url_for('index'))
    
    # Check if file was uploaded
    if 'xray_image' not in request.files:
        flash('No file uploaded. Please select an X-ray image.', 'error')
        return redirect(url_for('index'))
    
    file = request.files['xray_image']
    
    # Check if file was actually selected
    if file.filename == '':
        flash('No file selected. Please choose an X-ray image.', 'error')
        return redirect(url_for('index'))
    
    # Validate file type
    if not allowed_file(file.filename):
        flash('Invalid file type. Please upload a PNG, JPG, or JPEG image.', 'error')
        return redirect(url_for('index'))
    
    # Save the uploaded file
    filename = secure_filename(file.filename)
    # Add timestamp to avoid filename conflicts
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    filename = f"{timestamp}_{filename}"
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)
    
    # TODO: Run inference on uploaded image
    # Example:
    # from PIL import Image
    # import numpy as np
    # 
    # # Load and preprocess image
    # img = Image.open(filepath)
    # img = img.resize((224, 224))  # Adjust size based on your model
    # img_array = np.array(img) / 255.0  # Normalize
    # img_array = np.expand_dims(img_array, axis=0)
    # 
    # # Run prediction
    # predictions = model.predict(img_array)
    # 
    # # Process results
    # disease_labels = ['Atelectasis', 'Cardiomegaly', 'Effusion', ...]
    # results = process_predictions(predictions, disease_labels)
    
    # Get predictions (currently using dummy data)
    predictions, overall_status = get_dummy_predictions()
    
    # Prepare user data
    user_data = {
        'name': name,
        'age': age,
        'gender': gender
    }
    
    # Render results page
    return render_template(
        'result.html',
        user_data=user_data,
        predictions=predictions,
        overall_status=overall_status,
        image_filename=filename,
        timestamp=datetime.now().strftime('%B %d, %Y at %I:%M %p')
    )


@app.route('/uploads/<filename>')
def uploaded_file(filename):
    """Serve uploaded files."""
    from flask import send_from_directory
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)


@app.errorhandler(413)
def too_large(e):
    """Handle file size errors."""
    flash('File is too large. Maximum size is 16MB.', 'error')
    return redirect(url_for('index'))


if __name__ == '__main__':
    # Run the application
    # Debug mode should be False in production
    app.run(debug=True, host='0.0.0.0', port=5000)
