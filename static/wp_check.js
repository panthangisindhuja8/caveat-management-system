




// function searchWpCaveat(){

//     let text =
//         document.getElementById("search_text").value.trim();
    
    
//     // VALIDATION

//     if(text === ""){

//         alert("Please Enter Search Text ❌");

//         return;
//     }


//     fetch("/search_wp_caveat", {

//         method: "POST",

//         headers: {
//             "Content-Type": "application/json"
//         },

//         body: JSON.stringify({
//             search_text: text
//         })

//     })

//     .then(res => res.json())

//     .then(data => {

//         let box = document.getElementById("resultBox");

//         box.innerHTML = "";

//         if(data.found){

//             let table = `

//                 <table class="wp-result-table">

//                     <tr>

//                         <th>Caveat No</th>
//                         <th>Year</th>
//                         <th>Caveator Name</th>
//                         <th>District</th>
//                         <th>Caveat Text</th>

//                     </tr>

//             `;

//             data.data.forEach(r => {

//                 table += `

//                     <tr>

//                         <td>${r.caveat_no}</td>

//                         <td>${r.year}</td>

//                         <td>${r.caveator_name}</td>

//                         <td>${r.district}</td>

//                         <td class="text-cell">
//                             ${r.caveat_text}
//                         </td>

//                     </tr>

//                 `;
//             });

//             table += `</table>`;

//             box.innerHTML = table;

//         }
//         else{

//             box.innerHTML = `
//                 <h3 class="not-found">
//                     No Caveat Found ❌
//                 </h3>
//             `;
//         }

//     })

//     .catch(err => {

//         console.error(err);

//         alert("Server Error ❌");

//     });
// }

function searchWpCaveat(){

    let text =

        document.getElementById("search_text")
        .value.trim();


    // VALIDATION

    if(text === ""){

        alert("Please Enter Search Text ❌");

        return;
    }


    fetch("/search_wp_caveat", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({

            search_text: text

        })

    })

    .then(res => res.json())

    .then(data => {

        let box = document.getElementById("resultBox");

        box.innerHTML = "";


        // ================= FOUND =================

        if(data.found){

            let table = `

                <table class="wp-result-table">

                    <tr>

                        <th>Caveat No</th>

                        <th>Year</th>

                        <th>Category</th>

                        <th>Caveator Name</th>

                        <th>District</th>

                        <th>Caveat Text</th>

                    </tr>

            `;


            data.data.forEach(r => {

                table += `

                    <tr>

                        <td>
                            ${r.caveat_no}
                        </td>

                        <td>
                            ${r.year}
                        </td>

                        <td>
                            ${r.caveat_category}
                        </td>

                        <td>
                            ${r.caveator_name}
                        </td>

                        <td>
                            ${r.district}
                        </td>

                        <td class="text-cell">
                            ${r.caveat_text}
                        </td>

                    </tr>

                `;
            });


            table += `</table>`;


            box.innerHTML = table;

        }


        // ================= NOT FOUND =================

        else{

            box.innerHTML = `

                <h3 class="not-found">

                    No Caveat Found ❌

                </h3>

            `;
        }

    })

    .catch(err => {

        console.error("WP Search Error:", err);

        alert("Server Error ❌");

    });
}




function goBack(){

    window.location.href = "/wp_entry";
}