from fastapi import FastAPI, UploadFile, File
from PIL import Image
import torch 
import base64 
import io 
import torchvision.transforms as transforms
from fastapi.middleware.cors import CORSMiddleware

from fgsm import FGSM
from model import MNISTModel

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # frontend ko allow
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Model load
model = MNISTModel()
model.eval()

# Image transform
transform = transforms.Compose([
    transforms.Grayscale(),
    transforms.Resize((28, 28)),
    transforms.ToTensor()
])

@app.post("/attack")
async def attack_image(
    file: UploadFile = File(...),
    epsilon: float = 0.1
):
    # Image load
    image = Image.open(file.file)

    # Tensor
    image_tensor = transform(image).unsqueeze(0)

    # Clean prediction
    output = model(image_tensor)
    clean_pred = output.argmax(dim=1).item()

    # FGSM attack
    fgsm = FGSM(model, epsilon)
    label = torch.tensor([clean_pred])
    adv_image = fgsm.attack(image_tensor, label)

    # Adversarial prediction
    adv_output = model(adv_image)
    adv_pred = adv_output.argmax(dim=1).item()

    # Image to base64
    buffer = io.BytesIO()
    adv_pil = transforms.ToPILImage()(adv_image.squeeze())
    adv_pil.save(buffer, format="PNG")
    img_base64 = base64.b64encode(buffer.getvalue()).decode()

    return {
        "clean_prediction": clean_pred,
        "adversarial_prediction": adv_pred,
        "attack_success": clean_pred != adv_pred,
        "adversarial_image": img_base64
    }
