let expressions = ['happy', 'sad', 'surprised', 'sleepy', 'angry'];
let idx = 0;

function setup() {
	createCanvas(windowWidth, windowHeight);
	noLoop();

	drawBunny();

	const btn = document.getElementById('newCreatureBtn');
	if (btn) btn.addEventListener('click', () => {
		idx = (idx + 1) % expressions.length;
		drawBunny();
	});
}

function windowResized() {
	resizeCanvas(windowWidth, windowHeight);
	drawBunny();
}

function drawBunny() {
	background(40);
	const expr = expressions[idx];

	push();
	translate(width/2, height/2);

	noStroke();
	fill(230);
	ellipse(0, 60, 220, 140);

	fill(255);
	ellipse(0, -10, 140, 140);

	fill(255);
	rect(-36, -90, 24, 90, 12);
	rect(12, -90, 24, 90, 12);

	fill(255,200,210);
	ellipse(-36, -5, 30, 18);
	ellipse(36, -5, 30, 18);

	fill(0);
	if (expr === 'happy') {
		ellipse(-28, -12, 12, 12);
		ellipse(28, -12, 12, 12);
		stroke(0); strokeWeight(2); noFill();
		arc(0, 10, 60, 26, 0, PI);
		noStroke();
	} else if (expr === 'sad') {
		ellipse(-28, -10, 8, 8);
		ellipse(28, -10, 8, 8);
		stroke(0); strokeWeight(2); noFill();
		arc(0, 20, 60, 24, PI, 0);
		noStroke();
	} else if (expr === 'surprised') {
		ellipse(-28, -10, 14, 14);
		ellipse(28, -10, 14, 14);
		ellipse(0, 18, 14, 16);
	} else if (expr === 'sleepy') {
		stroke(0); strokeWeight(2);
		line(-40, -10, -16, -10);
		line(16, -10, 40, -10);
		noStroke();
		fill(0);
		rect(-18, 18, 36, 8, 4);
	} else if (expr === 'angry') {
		stroke(0); strokeWeight(3);
		line(-42, -24, -10, -8);
		line(42, -24, 10, -8);
		noStroke();
		fill(0);
		ellipse(-28, -10, 10, 10);
		ellipse(28, -10, 10, 10);
		rect(-18, 18, 36, 8, 3);
	}

	pop();
}
