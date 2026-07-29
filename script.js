const imageInput = document.getElementById("imageInput");
const photo = document.getElementById("photo");

const flipBtn = document.getElementById("flipBtn");
const saveBtn = document.getElementById("saveBtn");

const canvas = document.getElementById("canvas");


let isFlipped = false;



/* =========================
   UPLOAD PHOTO
========================= */

imageInput.addEventListener("change", function(){

    const file = this.files[0];

    if(!file) return;


    const reader = new FileReader();


    reader.onload = function(e){

        photo.src = e.target.result;

        photo.style.display = "block";

        // reset flip when new image loads

        isFlipped = false;

        photo.style.transform = "scaleX(1)";

    };


    reader.readAsDataURL(file);


});



/* =========================
   MIRROR PHOTO
========================= */

flipBtn.addEventListener("click", function(){


    if(!photo.src){

        alert("Please upload a photo first.");

        return;

    }


    isFlipped = !isFlipped;


    if(isFlipped){

        photo.style.transform = "scaleX(-1)";

    }else{

        photo.style.transform = "scaleX(1)";

    }


});



/* =========================
   SAVE IMAGE
========================= */

saveBtn.addEventListener("click", function(){


    if(!photo.src){

        alert("Please upload a photo first.");

        return;

    }



    html2canvas(canvas,{

        scale:3,

        useCORS:true

    }).then(function(result){


        const link = document.createElement("a");


        link.download = "mirrored-photo.png";


        link.href = result.toDataURL("image/png");


        link.click();


    });


});
