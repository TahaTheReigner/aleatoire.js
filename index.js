"use strict";

const btn = document.querySelector("button");

const fruits = ["bananes" , "cerises " , "fraises", 'ananas' , "oranges"];

function random () {
    console.log(fruits[Math.round(Math.random() * (fruits.length - 1))]);
}


btn.addEventListener("click" , random);
