
//function to set a harmonic in one of the harmonic sliders boxes
//takes an object as an argument {hertz: int, decibel: int}
export function setHarmonicsSlider(harmonic){

    const harmonicsSliders = `
    <form class="harmonicSlidersBox">
        <input type="range" min="0" max="4000" value="${harmonic.frequency}" 
        class="slider hertzSlider hertzInput" aria-label="Hertz slider">

        <input type="range" min="-60" max="0" value="${harmonic.decibels}" 
        class="slider decibelSlider decibelInput" aria-label="Decibel Slider">

        <label class="numberInputs hertzValue">
            <input type="number" class="hertzInput typingInput" value = "${harmonic.frequency}">
            Hz
        </label>

        <label class="numberInputs">
            <input type="number" class="decibelInput typingInput" value = "${harmonic.decibels}">
            Db
        </label>
    </form>
    `;

    return harmonicsSliders;
}



//function that gets all of the slider inputs and returns a list of objects {frequency: #, decibels: #}
export function getSliderValues() {
    const harmonics = [];
    //going through each slider box and getting the frequency/ decibel pairs for each slider input
    document.querySelectorAll(".harmonicSlidersBox").forEach((pair) => {
        const frequency = pair.querySelector(".hertzInput").value;
        const decibels = pair.querySelector(".decibelInput").value;
        harmonics.push({frequency: frequency, decibels: decibels});
    });
    return harmonics;
}



//converting decibels to gain to attribute the decibel level to the frequencies 
    export function decibelsToGain(decibel) {
        return Math.pow(10, decibel / 20);
}



//function to take in a list of the slider values objects {frequency: , decibels: } and an audiocontext. 
//It then returns a list of oscillators, gainNodes, and destination {oscillator: , gainNode: } 
export function convertToOscillatorGain(list, audiocontext) {
    let outputList = [];
    const masterGain = audiocontext.createGain();

    list.forEach(object => {
        const oscillator = audiocontext.createOscillator();
        oscillator.type = "sine";
        const gainNode = audiocontext.createGain(); 

        oscillator.frequency.setValueAtTime(object.frequency, audiocontext.currentTime);

        gainNode.gain.value = decibelsToGain(object.decibels);

        oscillator.connect(gainNode);
        gainNode.connect(masterGain);

        outputList.push({oscillator: oscillator, gain: gainNode})
    });
    //this master gainNode is conneted to the destination so all of the other gainNodes onnected to it
    //will are also connected to the destination
    masterGain.connect(audiocontext.destination);

    return outputList;
}



//This function takes in a list of objects containing oscillators and their gainNodes {oscillator: , gainNode: } 
//and goes through and starts each oscillator 
export function startOscillators(objects, audiocontext) {
    const startTime = audiocontext.currentTime + 0.1;
    objects.forEach(object => {
        object.oscillator.start(startTime);
    });
}



//This function takes in a list of objects containing oscillators and their gainNodes {oscillator: , gainNode: } 
//and goes through and stops each oscillator 
export function stopOscillators(objects, audiocontext) {
    const stopTime = audiocontext.currentTime + 0.1;
    objects.forEach(object => {
        object.oscillator.stop(stopTime);
    });
} 


//this function takes in a list of frequency/decibel objects [{frequency: #, decibels: #}, ...], 
// clers the HTML of the harmonicsBox, calls the setHarmonicSlider() method a number of times equal to 
//the number of objects, and then adds the plus icon to the harmonicsBox at the end 

export function setHarmonicsBox(objects) {
    const harmonicsBox = document.querySelector("#harmonicsBox"); 
    const plusIcon = `<button id="plus-icon"><img id="plus-image" src="images/plus-icon.png" alt="plus symbol"></button>`
    harmonicsBox.innerHTML = ""; 
    objects.forEach(object => {
        harmonicsBox.innerHTML += setHarmonicsSlider(object);
    });
    harmonicsBox.innerHTML += plusIcon;
}

