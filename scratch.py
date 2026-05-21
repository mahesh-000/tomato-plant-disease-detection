import os
import tensorflow as tf
from tensorflow.keras.preprocessing import image
import numpy as np
import json

model = tf.keras.models.load_model('model/tomato_model.keras')
with open('model/classes.json', 'r') as f:
    class_names = json.load(f)

dataset_path = 'dataset'
if not os.path.exists(dataset_path):
    print('Dataset path not found')
    exit()

print("Testing model predictions:")
for class_name in os.listdir(dataset_path):
    class_path = os.path.join(dataset_path, class_name)
    if os.path.isdir(class_path):
        images = os.listdir(class_path)[:2]
        for img_name in images:
            img_path = os.path.join(class_path, img_name)
            img = image.load_img(img_path, target_size=(224, 224))
            img_array = image.img_to_array(img)
            
            # App.py preprocessing uses: img_array / 255.0
            img_array_norm = img_array / 255.0
            img_array_norm = np.expand_dims(img_array_norm, axis=0)
            
            prediction = model.predict(img_array_norm, verbose=0)
            pred_idx = np.argmax(prediction[0])
            pred_class = class_names[pred_idx]
            print(f'True: {class_name} -> Pred: {pred_class} (conf: {prediction[0][pred_idx]:.4f})')
