from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import tensorflow as tf
import numpy as np
from PIL import Image
import io

app = FastAPI(title="Plant Disease Prediction API")

# Dashboard.tsx fetches http://localhost:8000/predict from the browser,
# so the backend must allow the Vite dev server origin.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CLASS_NAMES = [
    'Apple___Apple_scab', 'Apple___Black_rot', 'Apple___Cedar_apple_rust', 'Apple___healthy',
    'Blueberry___healthy', 'Cherry_(including_sour)___Powdery_mildew',
    'Cherry_(including_sour)___healthy', 'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    'Corn_(maize)___Common_rust_', 'Corn_(maize)___Northern_Leaf_Blight', 'Corn_(maize)___healthy',
    'Grape___Black_rot', 'Grape___Esca_(Black_Measles)', 'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
    'Grape___healthy', 'Orange___Haunglongbing_(Citrus_greening)', 'Peach___Bacterial_spot',
    'Peach___healthy', 'Pepper,_bell___Bacterial_spot', 'Pepper,_bell___healthy',
    'Potato___Early_blight', 'Potato___Late_blight', 'Potato___healthy',
    'Raspberry___healthy', 'Soybean___healthy', 'Squash___Powdery_mildew',
    'Strawberry___Leaf_scorch', 'Strawberry___healthy', 'Tomato___Bacterial_spot',
    'Tomato___Early_blight', 'Tomato___Late_blight', 'Tomato___Leaf_Mold',
    'Tomato___Septoria_leaf_spot', 'Tomato___Spider_mites Two-spotted_spider_mite',
    'Tomato___Target_Spot', 'Tomato___Tomato_Yellow_Leaf_Curl_Virus', 'Tomato___Tomato_mosaic_virus',
    'Tomato___healthy'
]

# Load model once at startup — avoids reloading on every request
_model = None

def get_model():
    global _model
    if _model is None:
        _model = tf.keras.models.load_model("trained_plant_disease_model.keras")
    return _model


def predict_image(image_bytes: bytes) -> dict:
    """
    Run inference on raw image bytes and return a result dict.

    Preprocessing exactly mirrors the training pipeline:
        image_dataset_from_directory(
            image_size=(128, 128),
            color_mode="rgb",
            interpolation="bilinear",   # <-- Pillow BILINEAR below
        )
    That pipeline yields float32 tensors in [0, 255] with no built-in
    rescaling, so we do NOT divide by 255 here. If the model has a
    Rescaling(1./255) as its first layer it handles normalisation itself;
    if it was trained on raw [0, 255] values it also expects that range.
    Either way, passing [0, 255] float32 is correct.

    Response field contract (must match Dashboard.tsx / Result.tsx):
        "class"      - raw label string  (Result reads prediction.class)
        "confidence" - float in [0, 1]   (Result does Math.round(x * 100))
    """
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

    # BILINEAR matches TensorFlow's interpolation="bilinear" default
    image = image.resize((128, 128), resample=Image.BILINEAR)

    # float32 in [0, 255] — identical dtype/range to image_dataset_from_directory
    input_arr = tf.keras.utils.img_to_array(image)   # (128, 128, 3)
    input_arr = np.expand_dims(input_arr, axis=0)     # (1, 128, 128, 3)

    predictions = get_model().predict(input_arr)      # (1, 38)

    result_index = int(np.argmax(predictions))
    # Raw softmax output is already in [0, 1] — keep it that way.
    # Result.tsx does: Math.round(prediction.confidence * 100)
    confidence = float(np.max(predictions))
    label = CLASS_NAMES[result_index]

    parts = label.split("___")
    plant = parts[0].replace("_", " ")
    condition = parts[1].replace("_", " ") if len(parts) > 1 else "Unknown"

    return {
        # Fields consumed directly by the React frontend
        "class":      label,                # Dashboard.tsx types: data as Prediction { class: string }
        "confidence": round(confidence, 4), # Result.tsx: Math.round(confidence * 100) -> shown as %
        # Extra fields available for future UI use
        "plant":      plant,
        "condition":  condition,
        "is_healthy": "healthy" in label.lower(),
    }


@app.get("/")
def root():
    return {"message": "Plant Disease Prediction API is running."}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """
    Accepts a multipart/form-data POST with field name "file".

    Dashboard.tsx sends:
        const formData = new FormData();
        formData.append('file', selectedFile);
        fetch('http://localhost:8000/predict', { method: 'POST', body: formData })
    """
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type '{file.content_type}'. Please upload an image."
        )

    try:
        image_bytes = await file.read()
        result = predict_image(image_bytes)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

    return JSONResponse(content=result)
