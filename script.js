const main = document.getElementsByClassName('main');
const btn = document.getElementById('btn');
const h2 = document.querySelector('h2');
let arr = [
  {reason1:  "Resume too basic 😅"},
  {reason2:  "Portfolio missing 😐"},
  {reason3:  "Skills outdated 🕸️"},
  {reason4:  "Panic in interview 😬"},
  {reason5:  "Weak logic building 🤯"},
  {reason6:  "No real projects 📁"},
  {reason7:  "Low confidence 😇"},
  {reason8:  "Bad communication 😶"},
  {reason9:  "No consistency 😴"},
  {reason10: "Too many gaps 📉"},
  {reason11: "Late to interview ⏰"},
  {reason12: "Unclear answers 🤔"},
  {reason13: "Copy–paste knowledge 📋"},
  {reason14: "Debugging panic 🧨"},
  {reason15: "Applied everywhere 😂"},
  {reason16: "Salary too high 💸"},
  {reason17: "Poor Git skills 🐙"},
  {reason18: "Zero networking 🙈"},
  {reason19: "No follow-up 📭"},
  {reason20: "Camera fear 📷😳"

}];


btn.addEventListener('click', function () {
    let c1 = Math.floor(Math.random() * 256);
    let c2 = Math.floor(Math.random() * 256);
    let c3 = Math.floor(Math.random() * 256);

//     let maxwidth = window.innerWidth - 100;
// let maxheight = window.innerHeight - 100;
let x = Math.random() * 80;
let y = Math.random() * 90;

    let random = arr[Math.floor(Math.random() * arr.length)];
    h2.remove();
    let h1 = document.createElement('h1');
    h1.innerHTML = Object.values(random)[0];
    h1.style.position = 'absolute';
    h1.style.top = x + '%';
    h1.style.left = y + '%';
    h1.style.wrap = 'nowrap';

    // h1.style.height = '100px'
    // h1.style.width = '100px'
    h1.style.color = `rgb(${c1}, ${c2}, ${c3})`;
    document.querySelector('.main').append(h1);

});