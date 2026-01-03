const popUp = document.getElementById("add");
const popUpForm = document.querySelector(".popup");
const popUpClose = document.querySelector(".formData p");
const form = document.querySelector(".formData");
const inputClass = document.getElementById("inputClass");

let dataUser = JSON.parse(localStorage.getItem("data")) || [];
renderData();
function removeDataAtIndex(index) {
  dataUser.splice(index, 1);
  localStorage.setItem("data", JSON.stringify(dataUser));
  renderData();
}
function renderData() {
  const container = document.querySelector(".container-list");
  container.innerHTML = "";
  dataUser.forEach((data, index) => {
    const contlist = document.createElement("div");
    const pName = document.createElement("p");
    const pClass = document.createElement("p");
    const pActive = document.createElement("p");
    const btnDelete = document.createElement("button");

    btnDelete.textContent = "Delete";
    btnDelete.type = "button";
    btnDelete.classList.add("btnDelet");
    contlist.classList.add("contlist");

    pName.textContent = data.name;
    pClass.textContent = data.kelas;
    pActive.textContent = data.active;

    btnDelete.addEventListener("click", () => {
      removeDataAtIndex(index);
    });

    contlist.append(pName, pClass, pActive, btnDelete);
    container.append(contlist);
  });
}
popUp.addEventListener("click", () => {
  popUpForm.style.visibility = "visible";
});

popUpClose.addEventListener("click", () => {
  popUpForm.style.visibility = "hidden";
});
inputClass.addEventListener("input", () => {
  inputClass.value = inputClass.value
    .toUpperCase()
    .replaceAll(/[^IVXLCDM]/g, "");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  popUpForm.style.visibility = "hidden";
  const formData = new FormData(form);
  const name = formData.get("name");
  const kelas = formData.get("class");
  const active = formData.get("active");

  const contlist = {
    name,
    kelas,
    active,
  };
  dataUser.push(contlist);
  renderData();
  localStorage.setItem("data", JSON.stringify(dataUser));
  form.reset();
});
