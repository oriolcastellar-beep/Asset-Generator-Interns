let bg;
let cube;
let userImg;
let bgSelect;

const canvasW = 1080;
const canvasH = 1350;
const previewScale = 0.5;

const photoW = 642;
const photoH = 622;
const photoX = 219;
const photoY = 220;

let fileInput;

function preload() {
  bg = loadImage("background1.png");
  cube = loadImage("cube.png");
}

function setup() {
  createCanvas(canvasW * previewScale, canvasH * previewScale);
  pixelDensity(1);

  fileInput = createFileInput(handleFile);
  fileInput.hide();

  const button = createButton("Download PNG");
  button.position(20, 20);
  button.mousePressed(savePoster);

  bgSelect = createSelect();
  bgSelect.position(145, 20);

  bgSelect.option("Background 1", "background1.png");
  bgSelect.option("Background 2", "background2.png");
  bgSelect.option("Background 3", "background3.png");

  bgSelect.changed(changeBackground);
}

function draw() {
  background(0);

  scale(previewScale);

  image(bg, 0, 0, canvasW, canvasH);

  if (userImg) {
    drawCoverImage(userImg, photoX, photoY, photoW, photoH);
  } else {
    drawUploadPlaceholder();
  }

  image(cube, 0, 0, canvasW, canvasH);
}

function changeBackground() {
  bg = loadImage(bgSelect.value());
}

function mousePressed() {
  const mx = mouseX / previewScale;
  const my = mouseY / previewScale;

  const inside =
    mx > photoX &&
    mx < photoX + photoW &&
    my > photoY &&
    my < photoY + photoH;

  if (inside) {
    fileInput.elt.click();
  }
}

function drawUploadPlaceholder() {
  push();

  fill(18);
  stroke(80);
  strokeWeight(3);

  rect(photoX, photoY, photoW, photoH, 32);

  noStroke();
  fill(90);

  ellipse(
    photoX + photoW / 2,
    photoY + 210,
    120,
    120
  );

  rect(
    photoX + photoW / 2 - 100,
    photoY + 315,
    200,
    170,
    90
  );

  fill(245);
  stroke(120);
  strokeWeight(2);

  rect(
    photoX + photoW / 2 - 135,
    photoY + 500,
    270,
    58,
    6
  );

  noStroke();
  fill(0);

  textAlign(CENTER, CENTER);
  textSize(26);

  text(
    "Upload photo",
    photoX + photoW / 2,
    photoY + 529
  );

  pop();
}

function handleFile(file) {
  if (file.type === "image") {
    loadImage(file.data, img => {
      img.filter(GRAY);
      userImg = img;
    });
  }
}

function drawCoverImage(img, x, y, w, h) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;

  let sx, sy, sw, sh;

  if (imgRatio > boxRatio) {
    sh = img.height;
    sw = sh * boxRatio;

    sx = (img.width - sw) / 2;
    sy = 0;
  } else {
    sw = img.width;
    sh = sw / boxRatio;

    sx = 0;
    sy = (img.height - sh) / 2;
  }

  image(
    img,
    x,
    y,
    w,
    h,
    sx,
    sy,
    sw,
    sh
  );
}

function savePoster() {
  const exportGraphics = createGraphics(canvasW, canvasH);

  exportGraphics.background(0);

  exportGraphics.image(
    bg,
    0,
    0,
    canvasW,
    canvasH
  );

  if (userImg) {
    drawCoverImageToGraphics(
      exportGraphics,
      userImg,
      photoX,
      photoY,
      photoW,
      photoH
    );
  }

  exportGraphics.image(
    cube,
    0,
    0,
    canvasW,
    canvasH
  );

  save(
    exportGraphics,
    "portrait-generator.png"
  );
}

function drawCoverImageToGraphics(
  g,
  img,
  x,
  y,
  w,
  h
) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;

  let sx, sy, sw, sh;

  if (imgRatio > boxRatio) {
    sh = img.height;
    sw = sh * boxRatio;

    sx = (img.width - sw) / 2;
    sy = 0;
  } else {
    sw = img.width;
    sh = sw / boxRatio;

    sx = 0;
    sy = (img.height - sh) / 2;
  }

  g.image(
    img,
    x,
    y,
    w,
    h,
    sx,
    sy,
    sw,
    sh
  );
}