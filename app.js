let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();
function showAlert() {
    alert("Thank you for choosing Alto Showroom!");
}

function showDetails(model) {
    if (model === "VXR") {
        alert("Alto VXR - 660cc Engine, Manual Transmission, Fuel Efficient");
    } else if (model === "VXL") {
        alert("Alto VXL - 660cc Engine, Automatic, Power Windows, ABS");
    }
}

function submitForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill all fields!");
        return false;
    }

    alert("Thank you " + name + "! We will contact numder:03128488439 you soon.");
    return false;
}
// let cart = [];

 function addToCart(name, price) {
     cart.push({name, price});
    alert(name + " added to cart!");
    updateCartCount();
 }

function updateCartCount() {
    document.getElementById("cartCount").innerText = cart.length;
}

function openCart() {
    let items = "";
    let total = 0;

    cart.forEach(item => {
        items += `<p>${item.name} - Rs.${item.price}</p>`;
        total += item.price;
    });

    document.getElementById("cartItems").innerHTML = items;
    document.getElementById("total").innerText = "Total: Rs." + total;
    document.getElementById("cartModal").style.display = "block";
}

function closeCart() {
    document.getElementById("cartModal").style.display = "none";
}

function checkout() {
    alert("Order Placed Successfully!");
    cart = [];
    updateCartCount();
    closeCart();
}
function searchCars() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".car-card");

    cards.forEach(card => {
        let title = card.querySelector("h3").innerText.toLowerCase();
        card.style.display = title.includes(input) ? "block" : "none";
    });
}
// Modal open karne ke liye function
function openLogin() {
    document.getElementById("loginModal").style.display = "block";
}

// Modal close karne ke liye function
function closeLogin() {
    document.getElementById("loginModal").style.display = "none";
}

// Login logic
function loginUser() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if(user === "admin" && pass === "1234") {
        alert("Login Successful!");
        closeLogin(); // Ab ye error nahi dega
    } else {
        alert("Wrong Username or Password!");
    }
}
function removeFromCart(index) {
    cart.splice(index, 1);
    openCart();
    updateCartCount();
}
cart.forEach((item, index) => {
    items += `
    <p>
        ${item.name} - Rs.${item.price}
        <button onclick="removeFromCart(${index})">Remove</button>
    </p>`;
});
localStorage.setItem("cart", JSON.stringify(cart));
localStorage.removeItem("cart");
alert("Added to cart");

function showToast(msg) {
    let toast = document.createElement("div");
    toast.innerText = msg;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "black";
    toast.style.color = "white";
    toast.style.padding = "10px";
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2000);
}
showToast("Added to cart!");

function orderOnWhatsApp(name, price) {
  let msg = `I want to order ${name} for Rs.${price}`;
  let url = `https://wa.me/923128488439?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
}





























// cart.forEach((item, index) =>{
//     items += 
// } );


function addToCart(name, price) {
    cart.push({ name, price });

    localStorage.setItem("cart", JSON.stringify(cart)); // SAVE

    showToast(name + " added to cart!");
    updateCartCount();
}

function updateCartCount() {
    document.getElementById("cartCount").innerText = cart.length;
}

function checkout() {
    alert("Order Placed Successfully!");
    cart = [];
    localStorage.removeItem("cart"); // CLEAR STORAGE
    updateCartCount();
    closeCart();
}


function openCart() {
    let items = "";
    let total = 0;

    cart.forEach((item, index) => {
        items += `
        <p>
            ${item.name} - Rs.${item.price}
            <button onclick="removeFromCart(${index})">Remove</button>
        </p>`;
        total += item.price;
    });

    document.getElementById("cartItems").innerHTML = items;
    document.getElementById("total").innerText = "Total: Rs." + total;
    document.getElementById("cartModal").style.display = "block";
}

function loginUser() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user === "admin" && pass === "1234") {
        showToast("Login Successful!");
        closeLogin();
    } else {
        showToast("Wrong Username or Password!");
    }
}


function searchCars() {
    let input = document.getElementById("search").value.toLowerCase();
    let cards = document.querySelectorAll(".car-card");

    cards.forEach(card => {
        let title = card.querySelector("h3").innerText.toLowerCase();
        let price = card.querySelector("p").innerText.toLowerCase();

        if (title.includes(input) || price.includes(input)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function showToast(msg) {
    let toast = document.createElement("div");
    toast.innerText = msg;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#333";
    toast.style.color = "#fff";
    toast.style.padding = "12px 20px";
    toast.style.borderRadius = "5px";
    toast.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";
    
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2000);
}























function addCar() {
    let name = document.getElementById("carName").value;
    let price = document.getElementById("carPrice").value;
    let phone = document.getElementById("carPhone").value;
    let image = document.getElementById("carImage").files[0];

    if (!name || !price || !phone || !image) {
        alert("Fill all fields!");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(e) {

        let car = {
            name,
            price,
            phone,
            image: e.target.result
        };

        saveCar(car);
        displayCar(car);
    };

    reader.readAsDataURL(image);
}
function saveCar(car) {
    let cars = JSON.parse(localStorage.getItem("cars")) || [];
    cars.push(car);
    localStorage.setItem("cars", JSON.stringify(cars));
}

function displayCar(car) {
    let html = `
    <div class="car-card">
        <img src="${car.image}">
        <h3>${car.name}</h3>
        <p>Price: Rs. ${car.price}</p>

        <button onclick="buyNow('${car.phone}', '${car.name}')">
            Buy / Contact Seller
        </button>
    </div>
    `;

    document.querySelector(".cars").innerHTML += html;
}
function buyNow(phone, name) {
    let msg = `I want to buy your ${name}`;
    let url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
}
function loadCars() {
    let cars = JSON.parse(localStorage.getItem("cars")) || [];

    cars.forEach(car => displayCar(car));
}

loadCars();

















// import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

// const storage = getStorage();

// function uploadImage(file) {
//     const storageRef = ref(storage, 'cars/' + file.name);

//     return uploadBytes(storageRef, file).then(snapshot => {
//         return getDownloadURL(snapshot.ref);
//     });
// }
// import { getFirestore, addDoc, collection } from "firebase/firestore";

// const db = getFirestore();

// function saveCarToFirebase(car) {
//     addDoc(collection(db, "cars"), car);
// }
// function addCar() {
//     let name = document.getElementById("carName").value;
//     let price = document.getElementById("carPrice").value;
//     let phone = document.getElementById("carPhone").value;
//     let image = document.getElementById("carImage").files[0];

//     uploadImage(image).then(url => {

//         let car = {
//             name,
//             price,
//             phone,
//             image: url
//         };

//         saveCarToFirebase(car);
//     });
// }
// import { getDocs, collection } from "firebase/firestore";

// function loadCars() {
//     getDocs(collection(db, "cars")).then(snapshot => {
//         snapshot.forEach(doc => {
//             displayCar(doc.data());
//         });
//     });
// }