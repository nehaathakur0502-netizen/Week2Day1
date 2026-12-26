
    let ABC = "Testleaf";
let CBA = "";

for (let i = ABC.length - 1; i >= 0; i--) {

    CBA = CBA + ABC[i];

}

console.log("Original String:", ABC);
console.log("Reversed String:", CBA);

