'use strict';

let questions = [
    {
        title: 'Gato',
        alternatives: ["'Inglan", "vIghro'", "bo'Degh", "ghotI'"],
    correctAnswer: 1
    },
    {
        title: 'Ave',
        alternatives: ["Qagh", "mIv'a'", "lIghon", "bo'Degh"],
    correctAnswer: 3
    },
    {
        title: 'Rata',
        alternatives: ["vIghro'", "ghotI'", "Qagh", "Ha'DIbaH"],
    correctAnswer: 2
    },
    {
        title: 'Mosca',
        alternatives: ["bo'", "pum'a'", "ghotI'", "'Inglan"],
    correctAnswer: 0
    },
    {
    title: "Madre",
    alternatives: ["vav", "SoS", "puq", "tlhIngan"],
    correctAnswer: 1
    },
    {
    title: "Padre",
    alternatives: ["SoS", "vav", "puq", "Qel"],
    correctAnswer: 1
    },
    {
    title: "Hijo",
    alternatives: ["puq", "vav", "HoD", "Duj"],
    correctAnswer: 0
    },
    {
    title: "Nave",
    alternatives: ["juH", "Duj", "bIQ", "batlh"],
    correctAnswer: 1
    },
    {
    title: "Hogar",
    alternatives: ["SuvwI'", "batlh", "juH", "meQ"],
    correctAnswer: 2
    },
    {
    title: "Guerrero",
    alternatives: ["tlhIngan", "SuvwI'", "HoD", "Qel"],
    correctAnswer: 1
    },
    {
    title: "Capitán",
    alternatives: ["SuvwI'", "HoD", "QI'", "Hegh"],
    correctAnswer: 1
    },
    {
    title: "Honor",
    alternatives: ["yIn", "batlh", "Hegh", "Qapla'"],
    correctAnswer: 1
    },
    {
    title: "Éxito",
    alternatives: ["batlh", "Qapla'", "Hegh", "meQ"],
    correctAnswer: 1
    },
    {
    title: "Muerte",
    alternatives: ["yIn", "Hegh", "qa'", "bIQ"],
    correctAnswer: 1
    },
    {
    title: "Vida",
    alternatives: ["Hegh", "yIn", "tlhIngan", "QI'"],
    correctAnswer: 1
    },
    {
    title: "Estrella",
    alternatives: ["qo'", "Hov", "jaj", "Duj"],
    correctAnswer: 1
    },
    {
    title: "Mundo",
    alternatives: ["Hov", "qo'", "yIn", "SuvwI'"],
    correctAnswer: 1
    },
    {
    title: "Día",
    alternatives: ["Hov", "jaj", "yIn", "qo'"],
    correctAnswer: 1
    },
    {
    title: "Agua",
    alternatives: ["Soj", "bIQ", "meQ", "tlhIngan"],
    correctAnswer: 1
    },
    {
    title: "Comida",
    alternatives: ["bIQ", "Soj", "meQ", "bo'Degh"],
    correctAnswer: 1
    },
    {
    title: "Fuego",
    alternatives: ["bIQ", "meQ", "Soj", "yIn"],
    correctAnswer: 1
    },
    {
    title: "Doctor",
    alternatives: ["HoD", "Qel", "SuvwI'", "vav"],
    correctAnswer: 1
    },
    {
    title: "Klingon",
    alternatives: ["vIghro'", "tlhIngan", "qo'", "batlh"],
    correctAnswer: 1
    },
    {
    title: "Espíritu",
    alternatives: ["qa'", "yIn", "Hegh", "batlh"],
    correctAnswer: 0
    }
];


let app = {
    start: function() {
        this.currPosition = 0;
        this.score = 0;
        this.attachEventListeners();
        this.updateStats();
        this.showQuestion(questions[this.currPosition]);
    },

    attachEventListeners: function() {
        let alts = document.querySelectorAll('.alternative');
        alts.forEach((element, index) => {
            const clonedElement = element.cloneNode(true);
            element.parentNode.replaceChild(clonedElement, element);
            clonedElement.addEventListener('click', () => {
                this.checkAnswer(index);
            });
        });
    },

    showQuestion: function(q) {

        let titleDiv = document.getElementById('title');
        titleDiv.textContent = q.title;

        let alts = document.querySelectorAll('.alternative');
        
        alts.forEach(function(element, index){
            element.textContent = q.alternatives[index];        
        });
    },

    checkAnswer: function(userSelected) {

        let currQuestion = questions[this.currPosition];

        if(currQuestion.correctAnswer === userSelected) {
            // correct
            console.log('correct');
            this.score++;
            this.showResult(true);
        }
        else {
            // not correct
            console.log('wrong');
            this.showResult(false);
        }

        // refresh stats
        this.updateStats();

        // increase position
        this.increasePosition();

        // show next question
        this.showQuestion(questions[this.currPosition]);
    },

    increasePosition: function() {
        this.currPosition++;

        if(this.currPosition == questions.length) {
            this.currPosition = 0;
        }
    },

    updateStats: function() {
        let scoreDiv = document.getElementById('score');
        scoreDiv.textContent = `Your score: ${this.score}`;
    },

    showResult: function(isCorrect) {
        let resultDiv = document.getElementById('result');
        let result = '';

        // checks
        if(isCorrect) {
            result = 'Correct Answer!';
        }
        else {
            // get the current question
            let currQuestion = questions[this.currPosition];

            // get correct answer (index)
            let correctAnswIndex = currQuestion.correctAnswer;

            // get correct answer (text)
            let correctAnswText = currQuestion.alternatives[correctAnswIndex];

            result = `Wrong! Correct answer: ${correctAnswText}`;
        }

        resultDiv.textContent = result;
    }


    
};

app.start();






