let quoteHeader = "The present is of no importance.";
let quoteBody =
  "It is with the future that we have to deal. For the past is what man should not have been. The present is what man ought not to be. The future is what artists are. - Oscar Wilde";

function setup() {
  createCanvas(1200, 800);
  noStroke();
}

function draw() {
  // fill lavendar
  fill(200, 200, 255, 120);
  
  // variables 
  let flip = 1.5;
  let growWidth = ((frameCount / 2) % width) * flip;
  
  background(240, 240, 255);
  
  // expanding circle
  ellipse(width / 2, height / 2, growWidth);
  
  // triangles
  setCenter(width / 2, height / 2);
  polarTriangles((frameCount / 10) % 50, 30, 150);
  if (growWidth >= width * flip - 1) {
    flip = flip * -1;
  }

  // Quote stuff
  fill(255,155,0);
  textAlign(LEFT);
  
  textStyle(BOLD);
  textSize(20);
  textFont('Roboto Slab');
  text(quoteHeader, -150, -80, 300); // wraps at 300 pixels wide
  

  textStyle(NORMAL);
  textSize(13);
  fill(25);
  textFont('Poppins');
  text(quoteBody, -150, -20, 300); // wraps at 300 pixels wide
  
  
}
