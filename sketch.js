///////////////////////////////////////////////
///notes//////////////////////////////////////
/////////////////////////////////////////////
//randomness
//lines
//config
//polish



///////////////////////////////////////////////
///config/////////////////////////////////////
/////////////////////////////////////////////
let lineMax = 30
let colorShift = 35
let thickness = 1
let stepsPerFrame = 50
let frameSpeed = 60
let fade = 10  // 0 - 100

///////////////////////////////////////////////
///globals////////////////////////////////////
/////////////////////////////////////////////
let x,y
let r,g,b

///////////////////////////////////////////////
///sketch/////////////////////////////////////
/////////////////////////////////////////////






function setup() {
  createCanvas(windowWidth, windowHeight);
  frameRate(frameSpeed)
  x = random(width)
  y = random(height)
  r=random(255)
  g=random(255)
  b=random(255)
}

function draw() {
  for(ii=0; ii< stepsPerFrame; ii++) {
    step()
  }
}

function step() {
  background(0,0,0,fade);
  let newX = random(x-lineMax,x+lineMax)
  let newY = random(y-lineMax,y+lineMax)
  let newR = random(r-colorShift,r+colorShift)
  let newG = random(g-colorShift,g+colorShift)
  let newB = random(b-colorShift,b+colorShift)

  if(newX>width){
    newX=width
  }
  if(newY>height){
    newY=height
  }
  if(newX<0){
    newX=0
  }
  if(newY<0){
    newY=0
  }
  if(newR>255){
    newR=255
  }
  if(newR<0){
    newR=0
  }
  if(newG>255){
    newG=255
  }
  if(newG<0){
    newG=0
  }
  if(newB>255){
    newB=255
  }
  if(newB<0){
    newB=0
  }
  

  stroke(newR,newG,newB)
  strokeWeight(thickness)
  line(x,y,newX,newY)

  x = newX
  y = newY
  r = newR
  g = newG
  b = newB

}
