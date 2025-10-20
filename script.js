

// 1.
let calculator = {
    x: 0,
    y: 0,

    read: function() {
        this.x = +prompt("Enter x: ");
        this.y = +prompt("Enter y: ");
    },

    sum: function() {
        alert(`Sum: ${this.x + this.y}`);
    },

    mul: function() {
        alert(`Mul: ${this.x * this.y}`);
    }
};

// calculator.read();
// calculator.sum();
// calculator.mul();

//2.


let time = {
    hours: 10,
    minutes: 45,
    seconds: 30,

   
    showTime: function() {
        let h = this.hours < 10 ? "0" + this.hours : this.hours;
        let m = this.minutes < 10 ? "0" + this.minutes : this.minutes;
        let s = this.seconds < 10 ? "0" + this.seconds : this.seconds;

        document.body.innerHTML += h + ":" + m + ":" + s + "<br>";
    },

    changeSeconds: function(sec) {
        let total = this.hours * 3600 + this.minutes * 60 + this.seconds + sec;

        this.hours = Math.floor((total / 3600) % 24);
        this.minutes = Math.floor((total % 3600) / 60);
        this.seconds = total % 60;
    },

    changeMinutes: function(min) {
        this.changeSeconds(min * 60);
    },

    changeHours: function(h) {
        this.changeSeconds(h * 3600);
    }
};

// time.showTime();          
// time.changeSeconds(90);   
// time.showTime();
// time.changeMinutes(15);  
// time.showTime();
// time.changeHours(5);     
// time.showTime();


//3.

let Automobile = {
    color: "blue",
    model: "911 Carrera",
    year: 2024,
    manufact: "Porsche AG",


     autoInfo: function(){
        document.body.innerHTML += `
         <br>----------------------------------<br>
        <b>Model:</b> ${this.model},<br>
        <b>Manufact:</b> ${this.manufact},<br>
        <b>Year:</b> ${this.year},<br>
        <b>Color:</b> ${this.color}<br>
        `
     }
};


Automobile.autoInfo();

Automobile.name = `Valery Holovina`
Automobile.experience = 6
Automobile.driverInfo = function(){
    document.body.innerHTML += `
    <br>----------------------------------<br>
    <b>Driver:</b> ${this.name}, <br>
    <b>Experience:</b> ${this.experience}<br>
    `
}
Automobile.driverInfo();


let enteredYear = +prompt("Enter year to check if correct: ")
if(enteredYear == Automobile.year){
    alert(`Good 😊`)
}else{
    alert(`Bad 😢`)
}

let enteredColor = prompt("Enter color to replace: ")
Automobile.color = enteredColor

Automobile.autoInfo();
Automobile.driverInfo();