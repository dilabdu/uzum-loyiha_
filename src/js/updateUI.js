import { calculatePrice } from "../app.js";
const popularProductsTemplate = document.getElementById("popular-products");
const popularProductsList = document.getElementById("popular-products-list");

const expensiveTemplate = document.getElementById("expensive-products");
const expensiveProductsList = document.getElementById(
  "expensive-products-list"
);

function cheapestProducts(products) {
  products
    .sort((a, b) => {
      return a.price - b.price;
    })
    .slice(0, 20)
    .forEach((product) => {
      const { thumbnail, price, title, rating, description, id } = product;

      const clone = popularProductsTemplate.content.cloneNode(true);
      const img = clone.querySelector("img");
      const cardTitle = clone.querySelector(".card-title");
      const priceCart = clone.querySelector("#price_cart");
      const priceEl = clone.querySelector(".price");
      const priceMonth = clone.querySelector(".price_month");
      const product_description = clone.querySelector(".product_description");
      const productRating = clone.querySelector(".product_rating");
      const buyButton = clone.querySelector(".btn");
      const a = clone.querySelector("a");

      img.src = thumbnail;
      cardTitle.textContent = title;
      priceCart.textContent = calculatePrice(
        Math.floor(parseFloat(price) * 0.95 * 100) / 100
      );
      priceEl.textContent = calculatePrice(price);
      priceMonth.textContent =
        calculatePrice(Math.floor((parseFloat(price) / 12) * 100) / 100) +
        "/mo";
      product_description.textContent = description;
      productRating.textContent = `${rating}`;
      document.querySelectorAll(".like-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          btn.classList.toggle("text-red-500");
        });
      });
      buyButton.dataset.id = id;
      a.href = `/about.html?id=${id}`;

      popularProductsList.appendChild(clone);
    });
}

function expensiveProducts(products) {
  products;
  console
    .log(products)
    .sort((a, b) => {
      return b.price - a.price;
    })
    .slice(0, 20)
    .forEach((product) => {
      const { thumbnail, price, title, rating, description, id } = product;
      const clone = expensiveTemplate.content.cloneNode(true);

      const img = clone.querySelector("img");
      const cardTitle = clone.querySelector(".card-title");
      const priceCart = clone.querySelector("#price_cart");
      const priceEl = clone.querySelector(".price");
      const priceMonth = clone.querySelector(".price_month");
      const product_description = clone.querySelector(".product_description");
      const productRating = clone.querySelector(".product_rating");
      const buyButton = clone.querySelector(".btn");
      const a = clone.querySelector("a");

      img.src = thumbnail;
      cardTitle.textContent = title;
      priceCart.textContent = calculatePrice(
        Math.floor(parseFloat(price) * 0.95 * 100) / 100
      );
      priceEl.textContent = calculatePrice(price);
      priceMonth.textContent =
        calculatePrice(Math.floor((parseFloat(price) / 12) * 100) / 100) +
        "/mo";
      product_description.textContent = description;
      productRating.textContent = `${rating}`;
      document.querySelectorAll(".like-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          btn.classList.toggle("text-red-500");
        });
      });

      buyButton.dataset.id = id;
      a.href = `/about.html?id=${id}`;

      expensiveProductsList.appendChild(clone);
    });
}

const productTitle = document.getElementById("product_title");
const carouselEl = document.querySelector(".carousel");
// carouselEl.innerHTML = "";

const ratingEl = document.getElementById("rating");
const reviewsTemplate = document.getElementById("rewiews-template");
function reviewUI(reviews) {
  // console.log(reviews);
  const clone = reviewsTemplate.content.cloneNode(true);
  const user = clone.getElementById("user");
  const email = clone.getElementById("user_email");
  const dateEl = clone.getElementById("date");
  const descriptionEl = clone.getElementById("comment_description");

  reviews.forEach((r) => {
    const rating = Math.round(r, rating) * 2;
    ratingEl.childern[rating].setAttribute("checked", "checked");
    clone.ratingEl.textContent = r.rating;
    clone.user.textContent = r.reviewerName;
    clone.email.textContent = r.reviewerEmail;
    clone.dateEl.textContent = r.date;
    clone.descriptionEl.textContent = r.comment;
  });
}

function aboutUI(product) {
  console.log(product);
  const { id, title, images, reviews } = product;
  reviewUI(reviews);
  productTitle.textContent = title;

  if (images.length > 1) {
    images.forEach((img) => {
      carouselEl.innerHTML += `<div class="carousel-item w-full"> 
      <img src=${img} class="w-full"  alt="Tailwind css carousel"/>
      </div>`;
    });
  } else {
  }
}

export { cheapestProducts, expensiveProducts, aboutUI };
