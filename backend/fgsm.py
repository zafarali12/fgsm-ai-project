import torch
import torch.nn.functional as F

class FGSM:
    def __init__(self, model, epsilon=0.1):
        self.model = model
        self.epsilon = epsilon

    def attack(self, image, label):
      
        image.requires_grad = True

       
        output = self.model(image)

        
        loss = F.nll_loss(output, label)

        
        self.model.zero_grad()

        # backpropagation
        loss.backward()

        # gradient n
        data_grad = image.grad.data

        # FGSM formula
        perturbed_image = image + self.epsilon * data_grad.sign()

        
        perturbed_image = torch.clamp(perturbed_image, 0, 1)

        return perturbed_image
