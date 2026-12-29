let workIs=[
    "diffusive",
    "secretive",
    "interactive",
    "really awesome",
    "soft",
    "delicate",
    "flexible",
    "experiential"
]

// let mainAR = $(".mainAR").filter(':visible');


$(".sidePanelCollapse").click(
    function(){
        $(".sidePanel").toggle();
        $("marquee").toggle();
    }
)


$(".lost").click(
    function(){
        $(".aboutLink").toggle();
        $(".cvLink").toggle();
        $(".objectsLink").toggle();
        $(".homeLink").toggle();
    }
)

// OBJECT CLICK
$(".altarRoom").click(
    function(){
        $(".displayAltarRoom").show();
    }
)

$(".bodies").click(
    function(){
        $(".displayBodies").show();
    }
)

$(".teaWater").click(
    function(){
        $(".displayTW").show();
    }
)

$(".fyi").click(
    function(){
        $(".displayFYI").show();
    }
)

$(".homeland").click(
    function(){
        $(".displayHomeland").show();
    }
)

$(".gaf").click(
    function(){
        $(".displayGAF").show();
    }
)

$(".afo").click(
    function(){
        $(".displayBoobs").show();
    }
)
// OBJECT CLICK END


$(".object").click(
    function(){
        $(".display").show();
        $(".grayOut").show();
    }
)

$(".grayOut").click(
    function(){
        $(".display").hide();
        $(".grayOut").hide();
        $(".displayContent").hide();
        $(".mainAR").hide();
    }
)

$(".contactButton").click(
    function(){
        $(".contactWindow").toggle();
    }
)

$(".cvButton").click(
    function(){
        $(".cvWindow").toggle();
    }
)

$(".xContact").click(
    function(){
        $(".contactWindow").hide();
    }
)

$(".xCV").click(
    function(){
        $(".cvWindow").hide();
    }
)

$(function(){
    $(".draggable").draggable({
        stack:".draggable",
        containment:"window"
    })
})


// thumbs

// ALTAR ROOM
let thumbsAR = document.querySelectorAll(".thumbs.aR img");
let mainAR = document.getElementById("mainAR");

thumbsAR.forEach(function(thumb){
    thumb.addEventListener('click', function(){
    mainAR.src = thumb.src;
    thumbsAR.forEach(function(t){
        t.classList.remove('active');
    });
    thumb.classList.add('active');
    });
});

// BODIES

let thumbsBodies = document.querySelectorAll(".thumbs.tB img");
let mainBodies = document.getElementById("mainBodies");

thumbsBodies.forEach(function(thumb){
    thumb.addEventListener('click', function(){
    mainBodies.src = thumb.src;
    thumbsBodies.forEach(function(t){
        t.classList.remove('active');
    });
    thumb.classList.add('active');
    });
});

// TEAWATER

let thumbsTW = document.querySelectorAll(".thumbs.tTW img");
let mainTW = document.getElementById("mainTW");

thumbsTW.forEach(function(thumb){
    thumb.addEventListener('click', function(){
    mainTW.src = thumb.src;
    thumbsTW.forEach(function(t){
        t.classList.remove('active');
    });
    thumb.classList.add('active');
    });
});


// FYI
let thumbsFYI = document.querySelectorAll(".thumbs.tFYI img");
let mainFYI = document.getElementById("mainFYI");

thumbsFYI.forEach(function(thumb){
    thumb.addEventListener('click', function(){
    mainFYI.src = thumb.src;
    thumbsFYI.forEach(function(t){
        t.classList.remove('active');
    });
    thumb.classList.add('active');
    });
});


// Homeland
let thumbsHomeland = document.querySelectorAll(".thumbs.tHomeland img");
let mainHomeland = document.getElementById("mainHomeland");

thumbsHomeland.forEach(function(thumb){
    thumb.addEventListener('click', function(){
    mainHomeland.src = thumb.src;
    thumbsHomeland.forEach(function(t){
        t.classList.remove('active');
    });
    thumb.classList.add('active');
    });
});

// GAF
let thumbsGAF = document.querySelectorAll(".thumbs.tGAF img");
let mainGAF = document.getElementById("mainGAF");

thumbsGAF.forEach(function(thumb){
    thumb.addEventListener('click', function(){
    mainGAF.src = thumb.src;
    thumbsGAF.forEach(function(t){
        t.classList.remove('active');
    });
    thumb.classList.add('active');
    });
});

// Boobs
let thumbsBoobs = document.querySelectorAll(".thumbs.tBoobs img");
let mainBoobs = document.getElementById("mainBoobs");

thumbsBoobs.forEach(function(thumb){
    thumb.addEventListener('click', function(){
    mainBoobs.src = thumb.src;
    thumbsBoobs.forEach(function(t){
        t.classList.remove('active');
    });
    thumb.classList.add('active');
    });
});