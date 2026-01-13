# 🚀 Quick Setup Guide

## Getting Started in 3 Steps

### Step 1: Install Dependencies
Open a terminal in the project directory and run:

```bash
# Activate virtual environment
.\venv\Scripts\activate

# Install required packages
pip install -r requirements.txt
```

### Step 2: Run the Application
```bash
python app.py
```

### Step 3: Open in Browser
Navigate to: **http://localhost:5000**

---

## 📋 What You'll Need

- **Python 3.8+** installed on your system
- A web browser (Chrome, Firefox, Edge, Safari)
- Chest X-ray images for testing (PNG, JPG, or JPEG format)

---

## ✅ Testing the Application

1. **Fill out patient information**:
   - Enter a full name
   - Provide age (0-150)
   - Select gender

2. **Upload an X-ray image**:
   - Click "Choose File" or drag-and-drop
   - Supported formats: PNG, JPG, JPEG
   - Max size: 16MB

3. **Submit for analysis**:
   - Click "Analyze X-ray"
   - View results with confidence scores

---

## 🔧 Current Status

✅ **Working Features**:
- Clean, responsive UI
- Patient information form
- Image upload with preview
- Form validation (client & server-side)
- Dummy prediction display
- Results page with confidence scores
- Medical disclaimer
- Print results functionality

⏳ **Pending Integration**:
- Machine learning model
- Actual disease prediction
- Database for storing results

---

## 🤖 Next Steps for ML Integration

1. **Train Your Model**:
   - Use chest X-ray dataset (e.g., NIH ChestX-ray14, CheXpert)
   - Train multi-label classification model
   - Save model as `.h5`, `.pkl`, or `.pt` file

2. **Add Model to Project**:
   - Place model file in project root or create `/models` folder
   - Update path in `app.py`

3. **Install ML Dependencies**:
   ```bash
   pip install tensorflow pillow numpy opencv-python
   ```

4. **Update Prediction Function**:
   - Replace `get_dummy_predictions()` with actual inference
   - See README.md for detailed code examples

---

## 🐛 Common Issues

### Port Already in Use
```python
# In app.py, change the port:
app.run(debug=True, host='0.0.0.0', port=5001)
```

### Virtual Environment Not Activating
```bash
# Windows PowerShell - may need to enable scripts:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Dependencies Not Installing
```bash
# Upgrade pip first:
python -m pip install --upgrade pip
pip install -r requirements.txt
```

---

## 📞 Support

- Check `README.md` for comprehensive documentation
- Review code comments in `app.py`
- Examine TODO sections for integration points

---

**Happy Coding! 🎉**
