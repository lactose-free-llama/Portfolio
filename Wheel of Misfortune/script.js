let wheel = document.querySelector('.wheel');
let spinBtn = document.querySelector('.spinButton');
let value = Math.ceil(Math.random() * 3600);
let gameList = [];
let colorArray = [];

//spin wheel function.
// should add ability to pop up the winner.
spinBtn.onclick = function(){
    wheel.style.transform = "rotate(" + value +"deg)";
    value += Math.ceil(Math.random() * 3600);
}
//on load of file. 
const filePicker = document.getElementById('filePicker');
filePicker.addEventListener('change', async (event) => {
    const file = event.target.files[0];

    if (!file) return;
    try {
        const textData = await file.text(); 
        // //Parsing if it is a JSON file
        // if (file.type === "application/json") {
        // const parsedData = JSON.parse(textData);
        // console.log(parsedData);
        // }
    } catch (error) {
    }
    // const inp = document.getElementById("");
    // const oup = document.getElementById("wheel");
    const reader = new FileReader();
    reader.readAsText(file);
    reader.addEventListener('load', () => {
        const cdl = reader.result;
        parseFile(cdl)
    });
});
function parseFile (cdl) {
    gameList = cdl.split('\r\n');
    console.log(cdl);
    console.log(gameList);
    cleanPage();
    addSegments(gameList);
}
function cleanPage () {
    document.getElementById("sampleData").remove();
}
function addSegments () {
    console.log("we're gonna try");
    const parent = document.querySelector('#wheel');
    const newDiv = document.createElement('div');
    // <div class="wheel-segment" style="--i:1; --clr: #db7093;"><span>Lose a Turn</span></div>
/* <div class="sampleData" id="sampleData">
  <div class="wheel-segment" style="--i:1; --clr: #db7093;"><span>Lose a Turn</span></div> */

    for (let cnt = 0; cnt < gameList.length; cnt++) {
        console.log("cnt:" + cnt);
        newDiv.textContent = gameList[cnt];
        console.log(gameList[cnt]);
        newDiv.classList.add("wheel-segment");
        newDiv.setAttribute('style', '--i:'+ cnt+1);
        parent.append(newDiv);
    }
    console.log("well, we tried to add segments");
    generateWheel(gameList.length);
    console.log("gameList.length" + gameList.length);
    // console.log("well, we tried to fix the css");
}
    //oup.textContent = reader.result;

// for all lines in file
    // add line to array as new list item.
    // gameList
    // generateWheel(file);
    // // get text from file, 
    // // seperate each new line. 

    // // for each in array create segment of wheel.


function generateWheel(numGame) {
    var r = document.querySelector(':root');
    var rs = getComputedStyle(r);
    r.style.setProperty('--num-of-segments', numGame);
}


onload = function(){
    // sampleData
    // assign a variable with the sample data to autofill. 
    // an array

    // check how many variables are in the array
    // assign that number to a variable
    // generateWheel(that number);


    // when the screen loads we should be able to pull in the records to spin with.
    // we should start with a pop up asking if it wants to connect to discord. for now that wont work. so we'll just skip allowing them to select it. 
    // popup: "Would you like to connect to Steam?" "YES"//coming soon "NO"//default.
}

//when no:
// pull up a FORM so the user can enter their values. 
//maybe keep the form on the right side so we can remove or add values.
// when the user has completed adding the values, we can begin composing the wheel. 
// I can set default values for how many wheel slices to use and then update them later. 
// fill wheel function.

