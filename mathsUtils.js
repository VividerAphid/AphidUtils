function lerp(n1, n2, percent){
	let newN = 0;
	let q = 1 - percent;
    newN = n1 * q + n2 * percent;
	return newN;
}

function colorLerp(rgb1, rgb2, percent){
    
	let newRgb = {r:0, g: 0, b:0};
	let q = 1 - percent;
	newRgb.r = rgb1.r * q + rgb2.r * percent;
	newRgb.g = rgb1.g * q + rgb2.g * percent;
	newRgb.b = rgb1.b * q + rgb2.b * percent;
	return newRgb;
}