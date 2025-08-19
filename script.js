// Made by Katakana! / K. Ansi

let t = 0;
let baseFontSize = 4.5;

let segProperties = [
  {
    string: "10^",
    color: "#FF0000",
    background: "black",
    font: "Arial"
  },
  {
    string: "10^^",
    color: "#FF8000",
    background: "black",
    font: "Arial"
  },
  {
    string: "10^^^",
    color: "#FFFF00",
    background: "black",
    font: "Arial"
  },
  {
    string: "10^^^^",
    color: "#00FF00",
    background: "black",
    font: "Arial"
  },
  {
    string: "10^^^^^",
    color: "#00FFFF",
    background: "black",
    font: "Arial"
  },
  {
    string: "10^^^^^^",
    color: "#0000FF",
    background: "black",
    font: "Arial"
  },
  {
    string: "10^^^^^^^",
    color: "#8000FF",
    background: "black",
    font: "Arial"
  },
  {
    string: "10^^^^^^^^",
    color: "#FF00FF",
    background: "black",
    font: "Arial"
  },
  {
    string: "10^^^^^^^^^",
    color: "#FF0080",
    background: "black",
    font: "Arial"
  },
  {
    string: "10[^]",
    color: "#FFFFFF",
    background: "#404040",
    font: "Arial"
  },
  {
    string: "10[^]^",
    color: "#FF0000",
    background: "#404040",
    font: "Arial"
  },
  {
    string: "10[^]^^",
    color: "#FF8000",
    background: "#404040",
    font: "Arial"
  },
  {
    string: "10[^]^^^",
    color: "#FFFF00",
    background: "#404040",
    font: "Arial"
  },
  {
    string: "10[^]^^^^",
    color: "#00FF00",
    background: "#404040",
    font: "Arial"
  },
  {
    string: "10[^]^^^^^",
    color: "#00FFFF",
    background: "#404040",
    font: "Arial"
  },
  {
    string: "10[^]^^^^^^",
    color: "#0000FF",
    background: "#404040",
    font: "Arial"
  },
  {
    string: "10[^]^^^^^^^",
    color: "#8000FF",
    background: "#404040",
    font: "Arial"
  },
  {
    string: "10[^]^^^^^^^^",
    color: "#FF00FF",
    background: "#404040",
    font: "Arial"
  },
  {
    string: "10[^]^^^^^^^^^",
    color: "#FF0080",
    background: "#404040",
    font: "Arial"
  },
];

function baseFunction(n, s = 0){
  return Math.floor(10**10**n**0.8 - s).toLocaleString();
}

function layers(){
  return (t/1000)**0.5;
}

function numberSegmentHTML(properties, repetition){
  return "<div class='row' style='color:" + properties.color + "; background:" + properties.background + "; font-family: " + properties.font + "'><div class='text'>" + properties.string.repeat(repetition) + "</div></div>";
}

function updateFontSizes(){
  let targetElement;
  for(let i = 0; i < document.getElementsByClassName("text").length; i++){
    targetElement = document.getElementsByClassName("text")[i];
    targetElement.style.fontSize = Math.min(document.body.clientWidth / targetElement.clientWidth, 1) * baseFontSize + "vw";
  }
}

function update(){
  t++;
  let str = "";
  let remainder = 10**(layers() % 1);
  
  for(let i = Math.floor(layers()); i > 0; i--){
    if(remainder >= 1){
      str += numberSegmentHTML(segProperties[i-1], remainder);
    }
    remainder = 11**(remainder % 1) - 1;
  }
  
  str += "<div class='row'><div class='text'>";
  if(layers() < 1){
    str += baseFunction(layers(), 10);
  } else {
    str += baseFunction(remainder/11);
  }
  str += "</div></div>";
  document.body.innerHTML = str;
  updateFontSizes();
}

document.body.style.fontSize = baseFontSize + "vw";
setInterval(update, 10);