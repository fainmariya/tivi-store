import type { Product } from "../types/product";
import { cartService } from "../services/cart";

export function createProductCard(product: Product): HTMLElement {
  const card = document.createElement("article");
  card.classList.add("product-card");

  const productImage = document.createElement("img");
  productImage.classList.add("product-card__image");
  productImage.src = product.image;
  productImage.alt = product.name;
  card.append(productImage);

  const productContent = document.createElement("div");
  productContent.classList.add("product-card__content");
  card.append(productContent);

  const productCategory = document.createElement("p");
  productCategory.classList.add("product-card__category");
  productCategory.textContent = product.category;
  productContent.append(productCategory);

  const productTitle = document.createElement("h2");
  productTitle.classList.add("product-card__title");
  productTitle.textContent = product.name;
  productContent.append(productTitle);

  const productDescription = document.createElement("p");
  productDescription.classList.add("product-card__description");
  productDescription.textContent = product.description;
  productContent.append(productDescription);

  if (product.volume) {
    const productVolume = document.createElement("p");
    productVolume.classList.add("product-card__volume");
    productVolume.textContent = product.volume;
    productContent.append(productVolume);
  }

  const productPrice = document.createElement("p");
  productPrice.classList.add("product-card__price");
  productPrice.textContent = `$${product.price}`;
  productContent.append(productPrice);

  let currentActionElement: HTMLElement | null = null;

  const updateActionUI = () => {
    const quantity = cartService.getItemQuantity(product.id);
    let nextActionElement: HTMLElement;

    if (quantity === 0) {
      const addButton = document.createElement("button");
      addButton.classList.add("product-card__button");
      addButton.type = "button";
      addButton.textContent = "Add to Cart";

      addButton.addEventListener("click", () => {
        cartService.addItem(product);
        updateActionUI();
      });

      nextActionElement = addButton;
    } else {
      const counter = document.createElement("div");
      counter.classList.add("product-card__counter");

      const decreaseBtn = document.createElement("button");
      decreaseBtn.classList.add("product-card__counter-btn");
      decreaseBtn.type = "button";
      decreaseBtn.setAttribute("aria-label", `Decrease quantity of ${product.name}`);
      decreaseBtn.textContent = "−";

      decreaseBtn.addEventListener("click", () => {
        if (quantity > 1) {
          cartService.decreaseQuantity(product.id);
        } else {
          cartService.removeItem(product.id);
        }
        updateActionUI();
      });

      const quantitySpan = document.createElement("span");
      quantitySpan.classList.add("product-card__quantity");
      quantitySpan.textContent = String(quantity);

      const increaseBtn = document.createElement("button");
      increaseBtn.classList.add("product-card__counter-btn");
      increaseBtn.type = "button";
      increaseBtn.setAttribute("aria-label", `Increase quantity of ${product.name}`);
      increaseBtn.textContent = "+";

      increaseBtn.addEventListener("click", () => {
        cartService.increaseQuantity(product.id);
        updateActionUI();
      });

      counter.append(decreaseBtn, quantitySpan, increaseBtn);
      nextActionElement = counter;
    }

    if (currentActionElement) {
      currentActionElement.replaceWith(nextActionElement);
    } else {
      card.append(nextActionElement);
    }

    currentActionElement = nextActionElement;
  };

  updateActionUI();

  return card;
}
