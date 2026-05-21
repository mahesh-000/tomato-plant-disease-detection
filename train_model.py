import os
import json
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.applications import EfficientNetB0
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# Configuration
IMG_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS = 15

# Dataset already has train/ and val/ subdirectories
TRAIN_PATH = os.path.join("dataset", "train")
VAL_PATH = os.path.join("dataset", "val")

def main():
    print("Loading and preparing data...")

    # IMPORTANT: Do NOT rescale to 1/255!
    # EfficientNetB0 has a built-in Rescaling layer that expects [0, 255] input.
    # Double-normalizing was causing the model to learn nothing.

    train_datagen = ImageDataGenerator(
        rotation_range=20,
        width_shift_range=0.2,
        height_shift_range=0.2,
        horizontal_flip=True,
        fill_mode='nearest'
    )

    val_datagen = ImageDataGenerator()  # No transforms for validation

    train_data = train_datagen.flow_from_directory(
        TRAIN_PATH,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        color_mode='rgb'
    )

    val_data = val_datagen.flow_from_directory(
        VAL_PATH,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        color_mode='rgb'
    )

    print(f"Found {train_data.samples} training images in {train_data.num_classes} classes")
    print(f"Found {val_data.samples} validation images in {val_data.num_classes} classes")
    print(f"Classes: {list(train_data.class_indices.keys())}")

    # ──── Phase 1: Train with frozen base (feature extraction) ────
    print("\n=== Phase 1: Feature extraction (frozen base) ===")
    base_model = EfficientNetB0(
        weights='imagenet',
        include_top=False,
        input_shape=(224, 224, 3)
    )
    base_model.trainable = False

    model = models.Sequential([
        base_model,
        layers.GlobalAveragePooling2D(),
        layers.BatchNormalization(),
        layers.Dense(256, activation='relu'),
        layers.Dropout(0.5),
        layers.Dense(train_data.num_classes, activation='softmax')
    ])

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=1e-3),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    model.fit(
        train_data,
        validation_data=val_data,
        epochs=10
    )

    # ──── Phase 2: Fine-tune top layers of base model ────
    print("\n=== Phase 2: Fine-tuning top layers ===")
    base_model.trainable = True
    # Freeze all layers except the last 20
    for layer in base_model.layers[:-20]:
        layer.trainable = False

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=1e-5),  # Much lower LR
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    model.fit(
        train_data,
        validation_data=val_data,
        epochs=5
    )

    # ──── Save model and class mappings ────
    print("\nSaving model and class mappings...")
    os.makedirs("model", exist_ok=True)

    model.save("model/tomato_model.keras")

    class_indices = train_data.class_indices
    idx_to_class = {str(v): k for k, v in class_indices.items()}

    mapping = {
        "idx_to_class": idx_to_class,
        "class_indices": class_indices
    }

    with open("model/class_mapping.json", "w") as f:
        json.dump(mapping, f, indent=2)

    class_names = list(class_indices.keys())
    with open("model/classes.json", "w") as f:
        json.dump(class_names, f, indent=2)

    print("✅ Model trained and saved successfully!")

if __name__ == "__main__":
    main()
