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
    gameList = cdl.split('\r\n');
    // console.log(cdl);
    // console.log(gameList);
    cleanPage();
    addSegments(gameList);
    // console.log("end parse file");
}
function cleanPage () {
    document.getElementById("sampleData").remove();
}
function addSegments () {
    //from memove sample data:
    // console.log("starting add segments function");

    //locate parent wheel
    const parent = document.querySelector('#wheel');
    //define div1
    const newDiv = document.createElement('div');
    //add class to div1
    newDiv.classList.add("newData");
    // add attribute to div 1
    newDiv.setAttribute('id', 'newData');
    //add div 1 to wheel 
    parent.append(newDiv);


    // define parent2 as div1 using it's id now that it exists
    const parent2 = document.querySelector('#newData');
    console.log("starting for loop");
    //for all in gamelist create wedge and add wegde to parent 2
    for (let cnt = 0; cnt < gameList.length; cnt++) {
        // define div1/the parent before denining div2/the bb
        let newDiv2 = document.createElement('div');

        console.log("cnt:" + cnt);

     //TODO        Wedge creation stuff, set id to number count.
     // add attributes to div2
        newDiv2.setAttribute('style', '--i:'+ (cnt + 1) );
        newDiv2.setAttribute('id', '--i:'+ (cnt + 1));
        //add span as an attribute
        // define span
        let newSpan = document.createElement('span');
        //set text to be name of game    
        newSpan.textContent = gameList[cnt];
        console.log("Name is: " + gameList[cnt]);
        // newDiv2.setAttribute('', '' + newSpan);
        newDiv2.append(newSpan);

     // add class to div2
        newDiv2.classList.add("wheel-segment");
    
     //TODO        add details to div1
     //add span to non existent div before placing div
        
     //add div2 to div1        
        parent2.append(newDiv2);
     //add span to div2
        // newDiv2.append(newSpan);
        console.log("added wedge,next loop");
     
            
    
    }
    console.log("ending for loop");

    // console.log("well, we tried to add segments");

    generateWheel(gameList.length);

    // console.log("gameList.length" + gameList.length);

    // console.log("well, we tried to fix the css");
    

    console.log("finished running function add segments");

}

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

