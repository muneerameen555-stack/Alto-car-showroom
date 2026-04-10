// function buy(product) {
//   document.getElementById("message").innerHTML =
//     "You bought: " + product;
// }

// function showAll() {
//   let items = document.getElementsByClassName("item");
//   for (let i = 0; i < items.length; i++) {
//     items[i].style.display = "block";
//   }
// }

// function showLaptops() {
//   showAll();
//   let accessories = document.getElementsByClassName("accessory");
//   for (let i = 0; i < accessories.length; i++) {
//     accessories[i].style.display = "none";
//   }
// }

// function showAccessories() {
//   showAll();
//   let laptops = document.getElementsByClassName("laptop");
//   for (let i = 0; i < laptops.length; i++) {
//     laptops[i].style.display = "none";
//   }
// }




function addTask() {
  let text = document.getElementById("task").value;

  if (text == "") {
    alert("Enter a task");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = text;

  document.getElementById("list").appendChild(li);

  document.getElementById("task").value = "";
}
