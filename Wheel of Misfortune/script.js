let wheel = document.querySelector('.wheel');
let spinBtn = document.querySelector('.spinButton');
let value = Math.ceil(Math.random() * 3600);
let gameList = [];
let colorArray = ["#B4D8E7", "#F1B1C2", "aquamarine", "purple", "#A37AB3", "greenyellow", "grey"];
let lastColor = "grey";
// colorPalettes: {cottonCandy: #B4D8E7; #ACBCD7; #F1B1C2; #D486B7; #A37AB3;} {sakura: #D5E0EF; #FEDCDC; #FFA7A7; #F25477; #EC2861}
// {iceCaps: #FDD6CD; #B0CBE6; #A5B5D2; #496995; #1E3156;}

//spin wheel function.
// should add ability to pop up the winner.
document.onload = function() {
    console.log("onload");
    // console.log(gameList);
    // console.log("end onload");
}

spinBtn.onclick = function(){
    console.log("onclick");
    wheel.style.transform = "rotate(" + value +"deg)";
    value += Math.ceil(Math.random() * 3600);
    readOption();
}
//on load of file. 
const filePicker = document.getElementById('filePicker');
filePicker.addEventListener('change', async (event) => {
    
    console.log("onfileload");
    const file = event.target.files[0];
    if (!file) return;
    try {
        const textData = await file.text(); 
    } catch (error) {
    }
    const reader = new FileReader();
    reader.readAsText(file);
    reader.addEventListener('load', () => {
        const cdl = reader.result;
        parseFile(cdl)
    });
});

function parseFile (cdl) {
    gameList = cdl
        .split(/\r?\n/)
        .map((entry) => entry.trim())
        .filter(Boolean);
    // console.log(cdl);
    // console.log(gameList);
    cleanPage();
    addSegments(gameList);
    // console.log("end parse file");
    // change colors
    // addColor();
}
function cleanPage () {
    document.getElementById("sampleData").remove();
    //update to read whichever div is there and remove it.
}
function addSegments () {
    const parent = document.querySelector('#wheel');
    const newDiv = document.createElement('div');
    newDiv.classList.add("newData");
    newDiv.setAttribute('id', 'newData');
    parent.append(newDiv);

    const parent2 = document.querySelector('#newData');
    const safeCount = Math.max(1, gameList.length || 1);
    const segmentAngle = 360 / safeCount;
    generateWheel(safeCount, segmentAngle);

    for (let cnt = 0; cnt < gameList.length; cnt++) {
        const newDiv2 = document.createElement('div');
        const color = addColor();
        const startAngle = cnt * segmentAngle - 90;
        const endAngle = startAngle + segmentAngle;
        const midAngle = startAngle + (segmentAngle / 2);
        const radius = 115;
        const labelAngleRad = (midAngle * Math.PI) / 180;
        const labelX = Math.cos(labelAngleRad) * radius;
        const labelY = Math.sin(labelAngleRad) * radius;
        const wedgeStyle = `--i:${cnt + 1}; --clr:${color}; --segment-angle:${segmentAngle}deg; --label-x:${labelX.toFixed(2)}px; --label-y:${labelY.toFixed(2)}px; --label-rotation:${midAngle.toFixed(2)}deg; background: conic-gradient(from ${startAngle}deg, ${color} 0deg ${endAngle - startAngle}deg, transparent ${endAngle - startAngle}deg 360deg);`;

        newDiv2.setAttribute('style', wedgeStyle);
        newDiv2.setAttribute('id', `segment-${cnt + 1}`);

        const newSpan = document.createElement('span');
        newSpan.textContent = gameList[cnt];
        newDiv2.append(newSpan);

        newDiv2.classList.add("wheel-segment");
        parent2.append(newDiv2);
    }
}

function addColor(){
    // #1E3156
    myColor = colorArray[Math.floor(Math.random() * colorArray.length)];
    console.log("color is");
    while (lastColor == myColor) {
        // console.log("need to reroll");
        myColor = colorArray[Math.floor(Math.random() * colorArray.length)];
        // console.log("new color is");
    }
    lastColor = myColor;
    // console.log("updated last color");
    return myColor;    
}
function generateWheel(numGame, segmentAngle = 360 / Math.max(1, numGame || 1)) {
    console.log("numGame: " + numGame + " segmentAngle: " + segmentAngle);
    const safeCount = Math.max(1, numGame || 1);
    const root = document.querySelector(':root');
    const labelSize = Math.max(0.55, Math.min(1, 1.15 - (safeCount * 0.015))).toFixed(2);
    console.log("safeCount: " + safeCount + " root: " + root + " labelSize: " + labelSize);
    root.style.setProperty('--num-of-segments', safeCount);
    root.style.setProperty('--degree-of-segments', `${segmentAngle}deg`);
    root.style.setProperty('--segment-label-size', `${labelSize}em`);
}
function readOption() {
    //read coordinates of rect
    //
    element=document.querySelector('.spinButton');
    var rect = element.getBoundingClientRect();
    console.log(rect.top, rect.right, rect.bottom, rect.left);
    var xval = rect.left + ((rect.right - rect.left) / 2);
    var yval =  rect.top;
    //get xy of pointer
    // get elemetn by id pointer
    var element1 = document.elementsFromPoint(xval, yval +10);

    // get by unique slice id
    // document.elementFromPoint(x, y) or document.elementsFromPoint(x, y).

    // spinButton = class.
    // .spinButton::before
    // delay alert until after animation
    // alert('Element is ' + element1[0].className);
    // create a 10 px div in neon green to determine where the pointer is
    const pointerIndicator = document.createElement('div');
    pointerIndicator.style.position = 'absolute';
    pointerIndicator.style.width = '5px';
    pointerIndicator.style.height = '5px';
    pointerIndicator.style.backgroundColor = 'green';
    pointerIndicator.style.left = `${xval}px`;
    pointerIndicator.style.top = `${yval - 100}px`;
    document.body.appendChild(pointerIndicator);

    //get the xy coordinate of the spinny thingy and pop up an alert 
    //option to close window.


    // get the area under the square
    // see if any divs are overlapping. 
    // alert content of div/span.


}
//when no:
// pull up a FORM so the user can enter their values. 
//maybe keep the form on the right side so we can remove or add values.
// when the user has completed adding the values, we can begin composing the wheel. 
// fill wheel function.


// TODO add ability to remove section under wheel instead of sample data so you can load multiple files.

//beyond scope: 
// add ability to enter manually. via a form. for online usage. (currently local only);
// onload = function(){
//     // sampleData
//     // assign a variable with the sample data to autofill. 
//     // when the screen loads we should be able to pull in the records to spin with.
//     // we should start with a pop up asking if it wants to connect to discord. for now that wont work. so we'll just skip allowing them to select it. 
//     // popup: "Would you like to connect to Steam?" "YES"//coming soon "NO"//default.
// }
// add ability to download list as txt file to reuse later.
//add steam integration to read your games.
//determine which games are multiplayer.
//determine which games your friend has. sort games based on what both players have.
//add ability for multiple friends
//catch errors for no games found.
