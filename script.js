let start  =  document.querySelector('.js-start');
let stop =  document.querySelector('.js-stop');
let note =  document.querySelector('.js-note');
let text =  document.querySelector('.js-text');
let ul  =  document.querySelector('.js-ul');
let notes = JSON.parse(localStorage.getItem('myNotes')) || [];

let recognition = new window.webkitSpeechRecognition();

recognition.continuous = true;

recognition.addEventListener('result' , function(event){
    console.log(event); 
    let resulttext = event.results[event.resultIndex][0].transcript;
    text.value +=  resulttext;
})

recognition.addEventListener('error', function(event) {
    console.log("Error occurred: " + event.error);
});

start.addEventListener('click' , function(){
    
    recognition.start();
});


stop.addEventListener('click' , function(){
    
    recognition.stop();
    
});

note.addEventListener('click' , function(){
    let li =  document.createElement('li');
    li.innerText = text.value;
    ul.appendChild(li);
    
notes.push(text.value);
localStorage.setItem('myNotes' , JSON.stringify(notes));
text.value='';
})







