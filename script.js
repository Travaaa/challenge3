
let birdX = 100;
let birdY = 300;
let birdSpeedX = 3;
let birdSpeedY = 0;
let wingFlap = 0;

let birdColor;
let wingColor;
let beakColor;
let eyeColor;

let moonRotation = 0;
let moonPhase = 0;
let clouds = [];
let time = 0;

function setup() {
    createCanvas(windowWidth, windowHeight);
    
    birdColor = color(70, 130, 180);   
    wingColor = color(255, 165, 0);    
    beakColor = color(255, 215, 0);    
    eyeColor = color(0, 0, 0);         
    
    birdX = width / 2;
    birdY = height / 2;
    
    // Inizializza nuvole
    initializeClouds();
}

function draw() {
    background(25, 25, 112);
    
    // Disegna elementi di sfondo
    drawMoon();
    drawClouds();

    updateBird();
    updateAnimations();

    drawBird(birdX, birdY);
    
    wingFlap += 0.3;
    time += 0.02;
}

function updateBird() {
    // Movimento orizzontale
    birdX += birdSpeedX;
    
    // da sx a dx
    if (birdSpeedX > 0) {

        if (birdX > width + 100) {
            birdX = -100; // Riappare da sinistra
        }
    } else {

        if (birdX < -100) {
            birdX = width + 100; // Riappare da destra
        }
    }
    
    birdY = constrain(birdY, height/2 - 50, height/2 + 50);
}

function drawBird(x, y) {
    push();
    translate(x, y);
    
    scale(2.5);
    
    if (birdSpeedX < 0) {
        scale(-1, 1);
    }
    
    // parti uccellino
    fill(birdColor);
    noStroke();
    ellipse(0, 0, 80, 50);
    
    fill(wingColor);
    noStroke();
    triangle(-35, -5, -55, -15, -55, 5);
    
    let wingOffset = sin(wingFlap) * 10;
    
    fill(wingColor);
    noStroke();
    triangle(-10, -20 + wingOffset, 20, -30 + wingOffset, 10, -5 + wingOffset);
    
    triangle(-10, 20 + wingOffset, 20, 30 + wingOffset, 10, 5 + wingOffset);
    
    fill(red(birdColor) + 30, green(birdColor) + 20, blue(birdColor) - 20);
    noStroke();
    ellipse(25, -5, 45, 40);
    
    fill(beakColor);
    noStroke();
    triangle(45, -10, 45, 0, 65, -5);
    
    fill(255);
    noStroke();
    ellipse(30, -15, 12, 12);
    
    fill(eyeColor);
    ellipse(32, -15, 8, 8);
    fill(255);
    ellipse(34, -17, 2, 2);
    
    stroke(255, 140, 0);
    strokeWeight(3);
    line(-8, 25, -8, 40);
    line(8, 25, 8, 40);
    
    fill(255, 140, 0);
    noStroke();
    ellipse(-8, 42, 6, 4);
    ellipse(8, 42, 6, 4);
    
    pop();

}
// Luna (parti e rotazione)
function drawMoon() {
    push();
    translate(width - 250, 120);
    rotate(moonRotation);
    
    fill(240, 240, 210);
    noStroke();
    ellipse(0, 0, 180, 180);
    
    fill(180, 180, 140);
    ellipse(-30, -25, 25, 20);
    ellipse(25, 12, 18, 18);
    ellipse(-12, 30, 14, 14);
    ellipse(45, -30, 22, 18);
    
    // ombra luminosa
    for (let r = 200; r > 180; r -= 4) {
        fill(240, 240, 210, 30);
        ellipse(0, 0, r, r);
    }
    
    pop();
}

// Funzione per nuvole
function initializeClouds() {
    clouds = [];
    for (let i = 0; i < 8; i++) {
        clouds.push({
            x: random(-100, width + 100),
            y: random(50, height * 0.4),
            size: random(40, 80),
            speed: random(0.3, 1.2),
            opacity: random(0.3, 0.7)
        });
    }
}
function drawClouds() {
    fill(255, 255, 255);
    noStroke();
    
    for (let cloud of clouds) {
        fill(255, 255, 255, cloud.opacity * 255);
        ellipse(cloud.x, cloud.y, cloud.size, cloud.size * 0.6);
        ellipse(cloud.x - cloud.size * 0.3, cloud.y, cloud.size * 0.8, cloud.size * 0.5);
        ellipse(cloud.x + cloud.size * 0.3, cloud.y, cloud.size * 0.7, cloud.size * 0.4);
        ellipse(cloud.x - cloud.size * 0.1, cloud.y - cloud.size * 0.2, cloud.size * 0.5, cloud.size * 0.3);
        ellipse(cloud.x + cloud.size * 0.1, cloud.y - cloud.size * 0.15, cloud.size * 0.6, cloud.size * 0.35);
        
        // Movimento nuvole
        cloud.x += cloud.speed;
        if (cloud.x > width + 100) {
            cloud.x = -100;
            cloud.y = random(50, height * 0.4);
        }
    }
}

// Funzione per aggiornare animazioni
function updateAnimations() {
    moonRotation += 0.01;
    moonPhase = sin(time * 0.5) * 0.5 + 0.5;
}


