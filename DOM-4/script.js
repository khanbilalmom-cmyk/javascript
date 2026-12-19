let clickBTn = document.querySelector("#classBtn");
let message = document.querySelector("#message");

// click event
// Element.addeventlistener(event, callback funcation)
clickBTn.addEventListener("click", function () {
  message.textContent = "Button clicked";
});

let darkmd = document.getElementById("darkMD");
let lightmd = document.getElementById("lightMD");
darkmd.addEventListener("click", function () {
  document.body.style.backgroundColor = "black";
});

let handlightmd = function () {
  document.body.style.backgroundColor = "white";
};

lightmd.addEventListener("click", handlightmd);

// input event
let search = document.getElementById("search");
let output = document.getElementById("output");
let showinputResult = document.getElementById("showinputResult");
let outputResult = "";

search.addEventListener("input", function () {
  outputResult = search.value;
});

showinputResult.addEventListener("click", function () {
  output.textContent = outputResult;
});

let gender = document.querySelectorAll("input[name='gender']");
for (let a = 0; a < gender.length; a++) {
  gender[a].addEventListener("input", function () {
    console.log(gender[a].value);
  });
}

// gender [male ,femaLe]
// loop [event1,event2]
// 0 male in the log
//1 feamle in the log

// change event
let couser = document.getElementById("course");
let select = document.getElementById("selectcourse");
couser.addEventListener("change", function () {
  select.textContent = `slsected couser ${couser.value}`;
});

//submit event
let registration = document.getElementById("registration");
let name = document.getElementById("name");
let result = document.getElementById("result");
registration.addEventListener("submit", function (e) {
  e.preventDefault();
  result.textContent = name.value;
});
