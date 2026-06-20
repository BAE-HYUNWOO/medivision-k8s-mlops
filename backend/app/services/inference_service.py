from __future__ import annotations

from io import BytesIO

import torch
import torch.nn.functional as F
from PIL import Image, ImageOps
from torchvision import transforms

from app.core.model_loader import ModelBundle

IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD = [0.229, 0.224, 0.225]
DISCLAIMER = "Research demo only. Not for clinical diagnosis or treatment decisions."
MULTILABEL_THRESHOLD = 0.50


def read_image_bytes(image_bytes: bytes) -> Image.Image:
    return Image.open(BytesIO(image_bytes)).convert("RGB")


def build_transform(size: int):
    # Keep this close to the CheXpert training transform: RGB -> resize -> tensor -> ImageNet normalization.
    return transforms.Compose([
        transforms.Resize((size, size)),
        transforms.ToTensor(),
        transforms.Normalize(IMAGENET_MEAN, IMAGENET_STD),
    ])


def predict_image_bytes(bundle: ModelBundle, image_bytes: bytes) -> dict:
    bundle.load()
    image = ImageOps.exif_transpose(read_image_bytes(image_bytes))
    transform = build_transform(bundle.size)
    x = transform(image).unsqueeze(0).to(bundle.device)

    with torch.no_grad():
        logits = bundle.model(x)

        if bundle.task_type == "multilabel":
            probs = torch.sigmoid(logits)[0]
            pred_idx = int(torch.argmax(probs).item())
            confidence = float(probs[pred_idx].item())
            probabilities = {
                bundle.class_names[i]: float(probs[i].item())
                for i in range(len(bundle.class_names))
            }
            positive_labels = [
                label for label, prob in probabilities.items()
                if prob >= MULTILABEL_THRESHOLD
            ]
            return {
                "predicted_index": pred_idx,
                "predicted_label": bundle.class_names[pred_idx],
                "confidence": confidence,
                "probabilities": probabilities,
                "positive_labels": positive_labels,
                "task_type": "multilabel",
                "disclaimer": DISCLAIMER,
            }

        probs = F.softmax(logits, dim=1)[0]
        pred_idx = int(torch.argmax(probs).item())
        confidence = float(probs[pred_idx].item())

    return {
        "predicted_index": pred_idx,
        "predicted_label": bundle.class_names[pred_idx],
        "confidence": confidence,
        "probabilities": {
            bundle.class_names[i]: float(probs[i].item())
            for i in range(len(bundle.class_names))
        },
        "positive_labels": [bundle.class_names[pred_idx]],
        "task_type": "multiclass",
        "disclaimer": DISCLAIMER,
    }
