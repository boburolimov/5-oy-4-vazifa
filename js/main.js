import {
  elContainer,
  elForm,
  elLoader,
  elTemplateCard
} from "./html-selection.js";
import { toast } from "./toast.js";

function ui(cars) {
  elContainer.innerHTML = "";
  cars.forEach((element) => {
    const clone = elTemplateCard.cloneNode(true).content;
    const elDeleteButton = clone.querySelector(".js-delete");
    const elTitle = clone.querySelector("h2");
    const elDescription = clone.querySelector(".trim");
    const generation = clone.querySelector(".generation");
    const year = clone.querySelector(".year");
    const colorname = clone.querySelector(".colorname");
    const category = clone.querySelector(".category");
    const maxSpeed = clone.querySelector(".maxSpeed");
    const acceleration = clone.querySelector(".acceleration");
    const fuelType = clone.querySelector(".fuelType");
    const country = clone.querySelector(".country");
    const description = clone.querySelector(".description");
    const id = clone.querySelector(".id");

    elTitle.innerText = element.name;
    elDescription.innerText = "trim:  " + element.trim;
    generation.innerText = "generation :  " + element.generation;
    year.innerText = "year :  " + element.year;
    colorname.innerText = "colorName :  " + element.colorName;
    category.innerText = "category :  " + element.category;
    maxSpeed.innerText = "maxSpeed :  " + element.maxSpeed;
    acceleration.innerText = "acceleration :  " + element.acceleration;
    fuelType.innerText = "fuelType :  " + element.fuelType;
    country.innerText = "country :  " + element.country;
    description.innerText = "description :  " + element.description;
    id.innerText = "id :  " + element.id;


    elDeleteButton.id = element.id;

    elContainer.appendChild(clone);
  });
}
function init() {
  elLoader.style.display = "block";
  fetch("https://json-api.uz/api/project/fn44/cars")
    .then((res) => {
      return res.json();
    })
    .then((res) => {
      ui(res.data);
    })
    .catch(() => {
      console.log("malumot hato olib kelindi");
    })
    .finally(() => {
      elLoader.style.display = "none";
    });
}

function deleteCar(id) {
  fetch(`https://json-api.uz/api/project/fn44/cars/${id}`, {
    method: "DELETE",
  })
    .then((res) => {
      return res.text();
    })
    .then((res) => {
      toast(res);
      elContainer.innerHTML = "";
      init();
    });
  //.catch(() => {})
  //.finally(() => {
  //  elLoader.style.display = "none";
  //});
}

function addCar ( car) {
    fetch(`https://json-api.uz/api/project/fn44/cars`, {
    method: "POST",
    headers: {
      "Content-Type": "aplication/json"
    },
    body: JSON.stringify(car),
  })
    .then((res) => {
      return res.json();
    })
    .then((res) => {
      toast(res);
      elContainer.innerHTML = "";
      init();
    });
}

init();




//crud

elForm.addEventListener("submit", (e) => {
e.preventDefault();
  const formdata = new FormData(elForm);

  const result = {};
  formdata.forEach((value, key) => {
    result[key] = value;
  });
  addCar(result);
  
});

elContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("js-delete")) {
    if (confirm("rostan ham ochirmoqchimisan")) {
      e.target.innerHTML = "Loading . . .";
      deleteCar(e.target.id);
    }
  }
});



