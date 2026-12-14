import {setHarmonicsSlider} from "./functions.js";
import {getSliderValues} from "./functions.js";
import {decibelsToGain} from "./functions.js";
import {convertToOscillatorGain} from "./functions.js";
import {startOscillators} from "./functions.js";
import {stopOscillators} from "./functions.js";




//getting the box of the element within the main tag that is the box for the actual form sliders
const harmonicsBox = document.querySelector("#harmonicsBox")

// getting the buttons for the frequency chart and harmonics guidelines
const guidelineButton = document.querySelector("#harmonicGuidelines");
const frequencyChartButton = document.querySelector("#frequencyChartButton");

//getting the play button that's meant to transpose the harmonies and play them as a sound
const playStopButton = document.querySelector("#playStop");

//getting the save button that will start the process of saving the current harmonic 
const saveButton = document.querySelector("#saveButton");

//getting the box for for the saved sound cards 
const saveCardsBox = document.querySelector("#savedSounds");

//list for the names of the save cards to identify which saved harmonic series to load 
const savedCardNames = [];
//list of lists of objects containing the harmonics for a series of harmonics that were saved
const savedSeries = [];

//this loading variable is used to signal that the program is loading a previously saved sound


//populating the slider box with sliders for base harmonics on startup
for ( let i = 0; i < 4; i++){
    const baseHarmonics = {frequency: 250, decibels: -30}
    harmonicsBox.innerHTML += setHarmonicsSlider(baseHarmonics);
}



// setting the display box to the harmonics guidelines when the harmonic guideline button is clicked
guidelineButton.addEventListener("click", (e) => {
    //getting the helper guides box that text will be displayed to
    const helperGuideBox = document.querySelector("#helperGuides");
    //the html template literal that will be placed in the helper box 
    const guidelines = `
    <ul>
        <li>Each slider represents one harmonic </li>
        <li>Harmonics are transposed onto eachother to make unique sounds</li>
        <li>The lowest frequency harmonic is called the fundamental frequeny and determines the note of the sound </li>
        <li>Harmonics are usually multiples of the fundamental frequency</li>
    </ul>
    `;

    //if the  box is already visible and showing the content, close it
    if (helperGuideBox.innerHTML == guidelines && helperGuideBox.style.display == "block"){
        helperGuideBox.style.display = "none";
    //if the box is visible but not displaying the guidelines, change the content to the guidelines
    }else if(helperGuideBox.innerHTML !== guidelines && helperGuideBox.style.display == "block"){
        //setting the text inside the helper box to the guidelines
        helperGuideBox.innerHTML = guidelines;
    }else{
        helperGuideBox.innerHTML = guidelines;
        helperGuideBox.style.display = "block";
    }
    });

// setting the display box to the frequency chart when the  frequency chart button is clicked
frequencyChartButton.addEventListener("click", (e) => {
    //getting the helper guides box that text will be displayed to
    const helperGuideBox = document.querySelector("#helperGuides");
    //the html template literal that will be placed in the helper box 
    const chart = `
    <ul id="frequenciesList">
        <li>262Hz: C</li>
        <li>294Hz: D</li>
        <li>330Hz: E</li>
        <li>349Hz: F</li>
        <li>392Hz: G</li>
        <li>440Hz: A</li>
        <li>494Hz: B</li>
        </ul>
        <p>You can go to <a href="https://muted.io/note-frequencies/" target="_blank">muted.io</a> 
        for a more precise and extensive chart</p>
    `;

    //if the  box is already visible and showing the content, close it
    if (helperGuideBox.innerHTML == chart && helperGuideBox.style.display == "block"){
        helperGuideBox.style.display = "none";
    //if the box is visible but not displaying the chart, change the content to the chart
    }else if(helperGuideBox.innerHTML !== chart && helperGuideBox.style.display == "block"){
        //setting the text inside the helper box to the guidelines
        helperGuideBox.innerHTML = chart;
        helperGuideBox.style.display = "block";
    }else{
        helperGuideBox.innerHTML = chart;
        helperGuideBox.style.display = "block";
    }
    });


//getting the harmonics sliders box and changing the values of one data type 
// in the slider or text box according to how the other changes
const sliderBox = document.querySelectorAll(".harmonicSlidersBox");
sliderBox.forEach((sliderBox) => {
// event listener for when the user changes something on one of the slider or text forms
    sliderBox.addEventListener("input", (e) => {
        //variables for the pairs of slider/text inputs based on what value they're supposed to track
        const hertzInputs = e.target.form.querySelectorAll(".hertzInput")
        const decibelInputs = e.target.form.querySelectorAll(".decibelInput")
        //if one of the hertz inputs were changed, change the other acccordingly
        if (e.target.className.includes("hertzInput")) {
            hertzInputs.forEach((hertz) => {
                hertz.value = e.target.value;
            });
        }
        //if one of the decibel inputs were changed, change the other acccordingly
        if (e.target.className.includes("decibelInput")) {
            decibelInputs.forEach((hertz) => {
                hertz.value = e.target.value;
            });
        }
    });
});


//getting the harmonics text input boxes and changing the values of one data type 
// in the slider or text box according to how the other changes
const textBoxInputs = document.querySelectorAll(".numberInputs");
textBoxInputs.forEach((textBox) => {
// event listener for when the user changes something on one of the slider or text forms
    textBox.addEventListener("input", (e) => {
        //variables for the pairs of slider/text inputs based on what value they're supposed to track
        const hertzInputs = e.target.form.querySelectorAll(".hertzInput")
        const decibelInputs = e.target.form.querySelectorAll(".decibelInput")

        //if one of the hertz inputs were changed, change the other acccordingly
        if (e.target.className.includes("hertzInput")) {
            hertzInputs.forEach((hertz) => {
                hertz.value = e.target.value;
            });
        }

        //if one of the decibel inputs were changed, change the other acccordingly
        if (e.target.className.includes("decibelInput")) {
            decibelInputs.forEach((hertz) => {
                hertz.value = e.target.value;
            });
        }
    });
});




//this variable will tell the event listener if the audio is playing. if it is playing it will resset the 
//oscillators and vice versa
let playing = false;
const audiocontext = new AudioContext();
let sliderValues = getSliderValues();
let oscillators = convertToOscillatorGain(sliderValues, audiocontext);

//playing and stoping the sound when the play/stop button is clicked
//event listener for when the play/stop button is clicked 
playStopButton.addEventListener("click", (e) => {
        if (playing == false) {
            sliderValues = getSliderValues();
            oscillators = convertToOscillatorGain(sliderValues, audiocontext);
        }
        
    if (playStopButton.textContent == "Play") {
        playStopButton.textContent = "Stop";
        playing = true;

        startOscillators(oscillators, audiocontext);
    }
    else if(playStopButton.textContent == "Stop") {
        playStopButton.textContent = "Play";

        stopOscillators(oscillators, audiocontext);
        playing = false;
    }
})



//event listener for the save button that will save the current harmonic. 
saveButton.addEventListener("click", function() {
    const saveCards = document.querySelectorAll(".saveCard")
    const abortController = new AbortController();

    saveCards.forEach((saveCard) => {
        saveCard.style.backgroundColor = "#FFD700";
        saveCard.style.color = "#243B4A"

        //when the mouse hovers over an individual save card, the card will change color to show that 
        //it is being targeted.
        saveCard.addEventListener("mouseenter", {abortController}, function() {
            saveCard.style.backgroundColor = "#243B4A";
            saveCard.style.color = "#FFD700"
        })
        //when the mouse hovers over an individual save card, the card will revert color to show that 
        //it is no longer being targeted.
        saveCard.addEventListener("mouseleave", {abortController}, function() {
            saveCard.style.backgroundColor = "#FFD700";
            saveCard.style.color = "#243B4A"
        });

        //event listener for when a save card is clicked to save a set of harmonics for that card 
        saveCard.addEventListener("click", function() {
            let cardName = saveCard.textContent; 
            if (savedCardNames.includes(cardName)) {
                let cardNameIndex = savedCardNames.indexOf(cardName); 
                let sliderValues = getSliderValues(); 
                sliderValues.sort((a, b) => a.frequency - b.frequency);
                savedSeries[cardNameIndex] = sliderValues;
                abortController.abort();
                saveCards.forEach((card) => {
                    card.style.backgroundColor = "#243B4A";
                    card.style.color = "#F4F4F9"
                });
                return;
            }
            else {
                savedCardNames.push(cardName);
                let sliderValues = getSliderValues(); 
                sliderValues.sort((a, b) => a.frequency - b.frequency);
                savedSeries.push(sliderValues);
                abortController.abort();
                saveCards.forEach((card) => {
                    card.style.backgroundColor = "#243B4A";
                    card.style.color = "#F4F4F9"
                });
                return;
            }
        });
    });
});



//event listener for when a save card is clicked. When the save card is clicked, the saved harmonic series 
//associated will be loaded, else, do nothing. 
const saveCards = document.querySelectorAll(".saveCard");
saveCards.forEach((soundCard) => {
    soundCard.addEventListener("click", function() {
        let selectedCardName = soundCard.textContent;
        if (soundCard.style.backgroundColor == "rgb(36, 59, 74)") {
            if (savedCardNames.includes(selectedCardName)) {
                let selectedSeries = savedSeries[savedCardNames.indexOf(selectedCardName)];
                harmonicsBox.innerHTML = "";
                selectedSeries.forEach((harmonic) => {
                    harmonicsBox.innerHTML += setHarmonicsSlider(harmonic);
                });
            }
        }
    });
}); 

