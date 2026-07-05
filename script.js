const main = document.querySelector("main");

const btn = document.querySelector("button");
const timer = document.querySelector("#timer");

const box = document.createElement("div");
box.classList.add('.box');
console.log(box);
let time = 0;
let interval;

const randomColor =()=>{
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    return `rgb(${r},${g},${b})`;
}

const randomBox = () => {
    box.style.backgroundColor = randomColor();
    main.append(box);


    const rY = Math.random() * 100;
    const rX = Math.random() * 100;
    box.style.top = `${rY}%`;
    box.style.left = `${rX}%`;

}

btn.addEventListener("click", () => {
  clearInterval(interval);

  interval = setInterval(() => {
   randomBox();
   
    time += 1;

    timer.textContent = time;
  }, 1000);
  setTimeout(() => {
    clearInterval(interval);
  }, 10000);
});
