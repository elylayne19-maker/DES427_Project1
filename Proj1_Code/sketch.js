let backgroundPic;
let cowPic;
let backgroundSong;
let cowX;
let cowY;
cowX=50;
cowY=580;

let shipX = 500;
// let ufoWidth;
// ufoWidth=200;


let ufo = {
  x:shipX,
  y:200,

displayUfo: function(){
  //beam
  fill('#e88fc777');
  triangle(this.x+100,this.y,this.x+200,this.y+510,this.x,this.y+510)
  //ship[]
  fill('#343A3B');
  ellipse(this.x+100,this.y+30,200,60);
  fill('#697071ff');
  ellipse(this.x+100,this.y+20,200,50);
  //glass
   fill('#7ba9b39f');
  ellipse(this.x+100,this.y,90,60);
  //alien
  fill('green');
  circle(this.x+100,this.y+10,40);
  fill('black');
  circle(this.x+95,this.y+10,10);
  circle(this.x+110,this.y+10,10);
  //highlight
  strokeWeight(0);
  fill('#b0c1c59f');
  circle(this.x+125,this.y-5,20); 
  circle(this.x+110,this.y-10,10);
},
}
 

//preload assets
function preload(){
  backgroundPic = loadImage('Assets/Farm.Background.png');
  cowPic = loadImage('Assets/Cow.png');
  soundFormats('mp3');
backgroundSong = loadSound('Assets/mixkit-far-from-home-795.mp3');
}

function setup() {
  createCanvas(1920*.7, 1080*.7);
  backgroundSong.play();
}



  

function draw() {
  backgroundPic.resize(1920,1080);
  background(backgroundPic);
  image(cowPic,cowX,cowY,180,180);
  
  textFont('Courier New');
  textSize(32);
  fill('white');
  text('Use Your Arrow Keys to Return the Cow to His Pen',20,50);
  if(cowX >= 900 && cowX <= 1100 && cowY >= 580){
  textSize(60);
  text('Nice!',980,600);
  }
  
  
  ufo.x = shipX
  ufo.displayUfo();

  // if( cowX <= 850 && cowX >= 750 && cowY <= 950 && cowY >= 850){
  

// }
}

//maybe swap to keyIsDown
// if (shipx within 50px of cowx)}
function keyPressed() {
  
  if (keyCode === UP_ARROW && shipX <= cowX + 40 && shipX >= cowX - 40) {
    cowY = cowY - 30;
  }
  
  if (keyCode === DOWN_ARROW && shipX <= cowX + 40 && shipX >= cowX - 40) {
    cowY = cowY + 30;
  }

  if (keyCode === LEFT_ARROW) {
    if(shipX <= cowX + 40 && shipX >= cowX - 40 && cowY <= 550){
      shipX = shipX - 50;
      cowX = cowX - 50;
    }
    else {
      shipX = shipX - 50;
    }
  }
  
  if (keyCode === RIGHT_ARROW) {
    if(shipX <= cowX + 40 && shipX >= cowX - 40 && cowY <= 550){
      shipX = shipX + 50;
      cowX = cowX + 50;
    }
    else {
      shipX = shipX + 50;
    }
}
//winning sound play
// function


}