
function input(val){
    document.getElementById("result").value += val
}

let cal = document.getElementById("calcu");

function solve() {
	let x = document.getElementById("result").value
	let y = eval(x)
	document.getElementById("result").value = y
}

function cear() {
	document.getElementById("result").value = ""
}