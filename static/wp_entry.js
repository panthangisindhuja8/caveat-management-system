


// function newWpEntry(){

//     // CLEAR GENERATED VALUES

//     document.getElementById("caveat_no").value = "";

//     document.getElementById("year").value = "";


//     // CLEAR FORM

//     document.getElementById("caveat_category").value = "";

//     document.getElementById("caveator_name").value = "";

//     document.getElementById("district").value = "";

//     document.getElementById("caveat_text").value = "";


//     // CURSOR FOCUS

//     document.getElementById("caveator_name").focus();
// }


// function saveWpCaveat(){


//     let category =
//     document.getElementById("caveat_category").value.trim();

//     let caveator =
//         document.getElementById("caveator_name").value.trim();

//     let district =
//         document.getElementById("district").value.trim();

//     let text =
//         document.getElementById("caveat_text").value.trim();



//     // VALIDATION
//     if(category === ""){

//     alert("Select Caveat Category ❌");

//     return;
//     }

//     if(caveator === ""){

//         alert("Enter Caveator Name ❌");

//         return;
//     }

//     if(district === ""){

//         alert("Select District ❌");

//         return;
//     }

//     if(text === ""){

//         alert("Enter Caveat Text ❌");

//         return;
//     }


//     let data = new FormData();

//     data.append("caveat_category",category);

//     data.append("caveator_name", caveator);

//     data.append("district", district);

//     data.append("caveat_text", text);


//     fetch("/save_wp_caveat", {

//         method: "POST",
//         body: data

//     })

//     .then(res => res.json())

//     .then(data => {

//         if(data.success){

//             alert("Saved Successfully ✅");

//             document.getElementById("caveat_no").value =
//                 data.caveat_no;

//             document.getElementById("year").value =
//                 data.year;

            

//             document.getElementById("caveator_name").value =
//                 data.caveator_name;

//             document.getElementById("district").value =
//                 data.district;

//             document.getElementById("caveat_text").value =
//                 data.caveat_text;

//         }
//         else{

//             alert(data.error || "Save Failed ❌");
//         }

//     })

//     .catch(err => {

//         console.error(err);

//         alert("Server Error ❌");

//     });
// }


function newWpEntry(){

    // CLEAR GENERATED VALUES

    document.getElementById("caveat_no").value = "";

    document.getElementById("year").value = "";


    // CLEAR FORM

    document.getElementById("caveat_category").value = "";

    document.getElementById("caveator_name").value = "";

    document.getElementById("district").value = "";

    document.getElementById("caveat_text").value = "";


    // CURSOR FOCUS

    document.getElementById("caveat_category").focus();
}



function saveWpCaveat(){


    // GET VALUES

    let category =

        document.getElementById("caveat_category")
        .value.trim();

    let caveator =

        document.getElementById("caveator_name")
        .value.trim();

    let district =

        document.getElementById("district")
        .value.trim();

    let text =

        document.getElementById("caveat_text")
        .value.trim();



    // VALIDATION

    if(category === ""){

        alert("Select Caveat Category ❌");

        return;
    }


    if(caveator === ""){

        alert("Enter Caveator Name ❌");

        return;
    }


    if(district === ""){

        alert("Select District ❌");

        return;
    }


    if(text === ""){

        alert("Enter Caveat Text ❌");

        return;
    }



    // FORMDATA

    let data = new FormData();


    data.append(

        "caveat_category",

        category
    );


    data.append(

        "caveator_name",

        caveator
    );


    data.append(

        "district",

        district
    );


    data.append(

        "caveat_text",

        text
    );



    // SAVE API

    fetch("/save_wp_caveat", {

        method: "POST",

        body: data

    })

    .then(res => res.json())

    .then(data => {

        if(data.success){

            alert(

                "WP Caveat Saved Successfully ✅\n\n" +

                "Caveat No : " + data.caveat_no +

                "\nYear : " + data.year
            );



            // SHOW GENERATED VALUES

            document.getElementById("caveat_no").value =

                data.caveat_no;


            document.getElementById("year").value =

                data.year;



            // KEEP PREVIOUS DETAILS VISIBLE

            document.getElementById("caveat_category").value =

                category;


            document.getElementById("caveator_name").value =

                caveator;


            document.getElementById("district").value =

                district;


            document.getElementById("caveat_text").value =

                text;

        }

        else{

            alert(data.error || "Save Failed ❌");
        }

    })

    .catch(err => {

        console.error("WP Save Error:", err);

        alert("Server Error ❌");

    });
}


















function goWpCheck(){

    window.location.href = "/wp_check";
}