

var container = document.querySelector(".container");
var input = document.getElementById("input");
var dataList = document.getElementById("list");
const items = [
  "carrot",
  "broccoli",
  "asparagus",
  "cauliflower",
  "corn",
  "cucumber",
  "green pepper",
  "lettuce",
  "mushrooms",
  "onion",
  "potato",
  "pumpkin",
  "red pepper",
  "tomato",
  "beetroot",
  "brussel sprouts",
  "peas",
  "zucchini",
  "radish",
  "sweet potato",
  "artichoke",
  "leek",
  "cabbage",
  "celery",
  "chili",
  "garlic",
  "basil",
  "coriander",
  "parsley",
  "dill",
  "rosemary",
  "oregano",
  "cinnamon",
  "saffron",
  "green bean",
  "bean",
  "chickpea",
  "lentil",
  "apple",
  "apricot",
  "avocado",
  "banana",
  "blackberry",
  "blackcurrant",
  "blueberry",
  "boysenberry",
  "cherry",
  "coconut",
  "fig",
  "grape",
  "grapefruit",
  "kiwifruit",
  "lemon",
  "lime",
  "lychee",
  "mandarin",
  "mango",
  "melon",
  "nectarine",
  "orange",
  "papaya",
  "passion fruit",
  "peach",
  "pear",
  "pineapple",
  "plum",
  "pomegranate",
  "quince",
  "raspberry",
  "strawberry",
  "watermelon",
  "salad",
  "pizza",
  "pasta",
  "popcorn",
  "lobster",
  "steak",
  "bbq",
  "pudding",
  "hamburger",
  "pie",
  "cake",
  "sausage",
  "tacos",
  "kebab",
  "poutine",
  "seafood",
  "chips",
  "fries",
  "masala",
  "paella",
  "som tam",
  "chicken",
  "toast",
  "marzipan",
  "tofu",
  "ketchup",
  "hummus",
  "chili",
  "maple syrup",
  "parma ham",
  "fajitas",
  "champ",
  "lasagna",
  "poke",
  "chocolate",
  "croissant",
  "arepas",
  "bunny chow",
  "pierogi",
  "donuts",
  "rendang",
  "sushi",
  "ice cream",
  "duck",
  "curry",
  "beef",
  "goat",
  "lamb",
  "turkey",
  "pork",
  "fish",
  "crab",
  "bacon",
  "ham",
  "pepperoni",
  "salami",
  "ribs"
];
// var dataSearch = "pizza";


input.addEventListener("input", () => {
    getRecipe(input.value)
})

getRecipe("pizza")
function getRecipe(dataSearch)  {
    var request = new XMLHttpRequest();

    request.open("GET", `https://forkify-api.jonas.io/api/v2/recipes?search=${dataSearch}`);

    request.send()

    request.addEventListener("load", () => {
        var data = JSON.parse(request.response).data.recipes;
        displayCards(data)
        // console.log(data[0])
    })

    request.addEventListener("error", () => {
        console.log("Thir is somthing wrong...")
    })
}

function displayCards(data) {
    box = "";
    for (var i = 0; i < data.length; i++){
        box += `
        <div class="row">
            <img src="${data[i].image_url}" alt="">
            <h2>${data[i].title.split(" ").slice(0,3).join(" ")}</h2>
            <p>${data[i].publisher}</p>
        </div>
        `
        container.innerHTML = box;
    }
}

function displayDataList() {
    box = "";
    for (var i = 0; i < items.length; i++){
        box += `
        <option value="${items[i]}"></option>
        `
        dataList.innerHTML = box;
    }
}
displayDataList()
